import { VideoTutor } from "@/components/video-tutor";

export default function Page() {
  return <div className="mx-auto max-w-6xl"><p className="text-sm font-bold text-[#4f6df5]">Personal video tutor</p><h1 className="mt-1 text-3xl font-extrabold tracking-tight">Teach Me</h1><p className="mt-2 text-[#68738a]">Turn a missing skill into a narrated video lesson with examples, practice, and knowledge checks.</p><VideoTutor /></div>;
}
