
import React, { useState, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality } from '@google/genai';
import { Theme, VoiceState } from '../types';
import { encode } from '../utils/audio';

interface VoiceControlProps {
  onResult: (expression: string, result: string) => void;
  theme: Theme;
}

const VoiceControl: React.FC<VoiceControlProps> = ({ onResult, theme }) => {
  const [voiceState, setVoiceState] = useState<VoiceState>(VoiceState.IDLE);
  const sessionRef = useRef<LiveSession | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);

  const stopListening = useCallback(() => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (scriptProcessorRef.current) {
      scriptProcessorRef.current.disconnect();
      scriptProcessorRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    setVoiceState(VoiceState.IDLE);
  }, []);

  const handleVoiceCommand = async () => {
    if (voiceState !== VoiceState.IDLE) {
      stopListening();
      return;
    }

    try {
      setVoiceState(VoiceState.LISTENING);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: "You are a calculator. When the user asks a math question, respond with ONLY the mathematical expression and the result, separated by an equals sign. For example, if the user asks 'what is five times three', your response text should be '5 * 3 = 15'.",
        },
        callbacks: {
          onopen: () => {
            // FIX: Cast window to `any` to allow for `webkitAudioContext` for cross-browser compatibility.
            const context = new ((window as any).AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            audioContextRef.current = context;
            const source = context.createMediaStreamSource(stream);
            const scriptProcessor = context.createScriptProcessor(4096, 1, 1);
            scriptProcessorRef.current = scriptProcessor;

            scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
              const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBlob = { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
              sessionPromise.then((session) => session.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(context.destination);
          },
          onmessage: (message: LiveServerMessage) => {
            if (message.serverContent?.outputTranscription) {
              const text = message.serverContent.outputTranscription.text.trim();
              if (text && text.includes('=')) {
                const parts = text.split('=').map(p => p.trim());
                if (parts.length === 2 && !isNaN(parseFloat(parts[1]))) {
                    onResult(parts[0], parts[1]);
                    stopListening();
                }
              }
            }
            if (message.serverContent?.turnComplete) {
              stopListening();
            }
          },
          onerror: (e: ErrorEvent) => {
            console.error('Gemini Live API Error:', e);
            setVoiceState(VoiceState.ERROR);
            stopListening();
          },
          onclose: () => {
            // Handled by stopListening
          },
        },
      });
      sessionRef.current = await sessionPromise;
    } catch (error) {
      console.error('Failed to start voice recognition:', error);
      setVoiceState(VoiceState.ERROR);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      }
    }
  };

  const MicIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8h-1a6 6 0 11-5.445-5.917.5.5 0 00-.555.591v1.174a.5.5 0 00.555.591A4 4 0 1011 8h-1a5 5 0 00-4.881 4.472A.5.5 0 005 13v.93a.5.5 0 00.553.496A6.992 6.992 0 0011 14.93z" clipRule="evenodd" />
    </svg>
  );

  return (
    <button
      onClick={handleVoiceCommand}
      className={`col-span-2 flex items-center justify-center h-20 rounded-2xl transition-all duration-300 ${theme.buttonShadow}
      ${voiceState === VoiceState.LISTENING ? `${theme.micListeningBg} text-white animate-pulse` : `${theme.operatorButtonBg} ${theme.operatorButtonText} hover:${theme.operatorButtonHoverBg}`}
      active:transform active:translate-y-px active:shadow-none focus:outline-none`}
    >
      <MicIcon />
    </button>
  );
};

export default VoiceControl;
