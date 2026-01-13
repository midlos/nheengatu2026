// Audio capabilities have been removed.
export type VoiceName = string;

export async function playTTS(text: string, voiceName?: VoiceName): Promise<void> {
  console.log("Audio disabled:", text);
  return Promise.resolve();
}
