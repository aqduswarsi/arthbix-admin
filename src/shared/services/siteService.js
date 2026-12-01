import { brand, appLinks, courses } from "../data/mockData";
import { api, imageUrl } from "../../api";

const wait = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getBrand() {
  await wait();
  return brand;
}

export async function getAppLinks() {
  await wait();
  return appLinks;
}

export async function getActiveSliders() {
  const data = await api("/sliders?status=active");
  return data.map((slide) => ({
    id: slide._id,
    title: slide.title,
    subtitle: slide.subtitle,
    image: imageUrl(slide.image),
    ctaLabel: "Explore courses",
    ctaLink: "/courses",
  }));
}

export async function getPublishedCourses() {
  await wait();
  return courses.filter((course) => course.status === "published");
}

export async function getCourseById(id) {
  await wait();
  return (
    courses.find(
      (course) => course.id === Number(id) && course.status === "published",
    ) || null
  );
}
