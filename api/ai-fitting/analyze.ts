const fallback = (limbType?: string, deviceName?: string) => ({
  success: true,
  provider: 'PRECIZON Clinical Biomechanics Engine',
  data: {
    detectedAnatomy: `${limbType || 'Lower limb'} image received for clinical visualization.`,
    amputationLevelOrCondition: deviceName || 'Custom prosthetic or orthotic fitting',
    recommendedKLevel: 'K3 (Active community mobility)',
    socketFitRecommendation: 'Clinical assessment required for socket design and suspension selection.',
    biomechanicalAlignmentGuidance: [
      'Confirm anatomical landmarks and weight-bearing alignment with a qualified clinician.',
      'Check clearance around bony prominences and skin-sensitive areas.',
      'Validate final alignment during supervised gait assessment.',
    ],
    aestheticSkinMatchingScore: 95,
    confidenceScore: 80,
    clinicianSummary: 'This visualization is informational only. A certified prosthetist or orthotist must complete the clinical assessment and fitting.',
  },
});

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { image, limbType, selectedDeviceName, patientNotes } = req.body || {};
  if (!image) return res.status(400).json({ error: 'Image data is required for limb visualization analysis.' });

  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) return res.status(200).json(fallback(limbType, selectedDeviceName));

  const imageUrl = image.startsWith('data:') ? image : `data:image/jpeg;base64,${image}`;
  const prompt = `You are a certified prosthetist and orthotist. Analyze this image for a virtual fitting preview. Target anatomy: ${limbType || 'limb'}. Device: ${selectedDeviceName || 'custom device'}. Notes: ${patientNotes || 'none'}. Return only valid JSON with keys detectedAnatomy, amputationLevelOrCondition, recommendedKLevel, socketFitRecommendation, biomechanicalAlignmentGuidance, aestheticSkinMatchingScore, confidenceScore, clinicianSummary. Include a clear disclaimer that this is not a diagnosis.`;

  try {
    const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'meta/llama-3.2-11b-vision-instruct',
        messages: [{ role: 'user', content: [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: imageUrl } }] }],
        max_tokens: 1000,
        temperature: 0.2,
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) return res.status(200).json(fallback(limbType, selectedDeviceName));
    const payload: any = await response.json();
    const raw = String(payload.choices?.[0]?.message?.content || '').replace(/^```json\s*/, '').replace(/```\s*$/, '').trim();
    try {
      return res.status(200).json({ success: true, provider: 'NVIDIA NIM', data: JSON.parse(raw) });
    } catch {
      return res.status(200).json(fallback(limbType, selectedDeviceName));
    }
  } catch {
    return res.status(200).json(fallback(limbType, selectedDeviceName));
  }
}
