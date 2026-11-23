import { Metadata } from "next"
import CourseDetailPage, { buildCourseMetadata } from "@/components/course-detail-page"
import { getCourseBySlug } from "@/data/courseData"

const slug = "hairstyling-course-chennai"
const course = getCourseBySlug(slug)!

export const metadata: Metadata = buildCourseMetadata(course)

export default function Page() {
  return <CourseDetailPage course={course} />
}
