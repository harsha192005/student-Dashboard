import { getCourses } from "@/lib/courses";
import { CourseTile } from "@/components/bento/CourseTile";

export async function CourseTiles({ startIndex = 2 }: { startIndex?: number }) {
  const courses = await getCourses();

  if (courses.length === 0) {
    return (
      <p className="col-span-full rounded-2xl border border-white/[0.06] bg-surface-elevated p-6 text-sm text-white/50">
        No courses found. Run the seed script in Supabase to add sample data.
      </p>
    );
  }

  return (
    <>
      {courses.map((course, i) => (
        <CourseTile
          key={course.id}
          course={course}
          staggerIndex={startIndex + i}
        />
      ))}
    </>
  );
}
