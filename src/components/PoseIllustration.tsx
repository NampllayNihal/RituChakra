const yogaPhotos: Record<string, { file: string; label: string }> = {
  child: { file: 'child-pose.webp', label: "Child's Pose (Balasana), kneeling and folded forward over a bolster" },
  'cat-cow': { file: 'cat-cow.webp', label: 'Cat-Cow Stretch on hands and knees' },
  'legs-wall': { file: 'legs-up-wall.webp', label: 'Lying on the back with legs resting vertically against a wall' },
  twist: { file: 'supine-twist.webp', label: 'Supine spinal twist, lying on the back with knees rotated to one side' },
  butterfly: { file: 'butterfly-pose.webp', label: 'Seated Butterfly Pose with the soles of the feet together' },
};

const sleepPhotos: Record<string, { file: string; label: string }> = {
  fetal: { file: 'fetal-position.webp', label: 'Side-lying fetal sleep position with softly bent knees and pillow support' },
  'supine-knees': { file: 'pillow-under-knees.webp', label: 'Lying on the back with a pillow supporting both knees' },
  'side-pillow': { file: 'pillow-between-knees.webp', label: 'Side-lying sleep position with a pillow between the knees' },
  elevated: { file: 'elevated-upper-body.webp', label: 'Resting with the upper body gently supported by pillows' },
};

export function PoseIllustration({ id, type = 'yoga' }: { id: string; type?: 'yoga' | 'sleep' }) {
  const image = (type === 'yoga' ? yogaPhotos : sleepPhotos)[id];
  if (!image) throw new Error(`Missing ${type} position photo for "${id}".`);
  const folder = type === 'yoga' ? 'yoga' : 'sleep';
  return (
    <div className={`pose-image-frame ${type === 'sleep' ? 'sleep-image-frame' : ''}`}>
      <img className="pose-photo" src={`/images/${folder}/${image.file}`} alt={image.label} loading="lazy" decoding="async" />
    </div>
  );
}
