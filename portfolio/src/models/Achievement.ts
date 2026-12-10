import mongoose, { Schema, Document, Model } from 'mongoose';

export type AchievementKind = 'award' | 'event' | 'certification' | 'press';

export interface IAchievement extends Document {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  _id: any;
  title: string;
  slug: string;
  kind: AchievementKind;
  award?: string;
  event: string;
  organiser?: string;
  date: Date;
  location?: string;
  prize?: string;
  summary: string;
  body?: string;
  images: { url: string; caption?: string }[];
  sources: { label: string; url: string }[];
  project?: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AchievementSchema = new Schema<IAchievement>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    kind: { type: String, enum: ['award', 'event', 'certification', 'press'], default: 'award' },
    award: String,
    event: { type: String, required: true },
    organiser: String,
    date: { type: Date, required: true },
    location: String,
    prize: String,
    summary: { type: String, required: true },
    body: String,
    images: [{ url: { type: String, required: true }, caption: String }],
    sources: [{ label: { type: String, required: true }, url: { type: String, required: true } }],
    project: String,
    featured: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Achievement: Model<IAchievement> =
  mongoose.models.Achievement || mongoose.model<IAchievement>('Achievement', AchievementSchema);

export default Achievement;
