import type { HobbiesItem, LanguagesItem } from "../types";
import codingIcon from "../../../assets/about/images/icons/Coding.webp";
import GameIcon from "../../../assets/about/images/icons/Game.webp";
import MusicIcon from "../../../assets/about/images/icons/Music.webp";
import MovieIcon from "../../../assets/about/images/icons/Movie.webp";
import FootballIcon from "../../../assets/about/images/icons/Football.webp";
import TravelIcon from "../../../assets/about/images/icons/Travel.webp";
import EducationIcon from "../../../assets/about/images/icons/education_icon.webp";
import ExperienceIcon from "../../../assets/about/images/icons/experience_icon.webp";
import LanguagesIcon from "../../../assets/about/images/icons/languages_icon.webp";
import HobbiesIcon from "../../../assets/about/images/icons/hobbies_icon.webp";

export const HOBBIES_ITEMS = [
  { src: codingIcon, label: "Programming" },
  { src: GameIcon, label: "Gaming" },
  { src: MusicIcon, label: "Music" },
  { src: MovieIcon, label: "Movies" },
  { src: FootballIcon, label: "Football" },
  { src: TravelIcon, label: "Traveling" },
] satisfies HobbiesItem[];

export const LANGUAGES_ITEMS = [
  { label: "Indonesia", percentage: 90 },
  { label: "English", percentage: 70 },
] satisfies LanguagesItem[];

export const ABOUT_BOTTOM_ICONS = {
  education: EducationIcon,
  experience: ExperienceIcon,
  languages: LanguagesIcon,
  hobbies: HobbiesIcon,
} as const;

export const PERSONAL_DESCRIPTION =
  "A Computer Science graduate who is very enthusiastic about starting a career as a Software Developer.  " +
  "Currently, I am focused on designing functional web interfaces while continuing to expand my knowledge in backend architecture " +
  "and automated quality assurance (QA) testing to gain a comprehensive understanding of applications. I truly enjoy the learning process, " +
  "solving technical problems through logical reasoning, and turning lines of code into actual digital solutions.";
