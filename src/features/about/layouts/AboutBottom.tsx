import { motion } from "framer-motion";
import type { AboutBottomIcon as IconType } from "../types";
import { fadeInTop } from "../../../utils/motionVariants.ts";
import AboutLanguages from "../components/layout/AboutLanguages";
import AboutHobbies from "../components/layout/AboutHobbies";
import AboutBottomIcon from "../components/ui/AboutBottomIcon";

type Props = {
  ICONS: IconType[];
};

export default function AboutBottom({ ICONS }: Props) {
  const iconMap = {
    education: ICONS.find((icon) => icon.id === "education"),
    experience: ICONS.find((icon) => icon.id === "experience"),
    languages: ICONS.find((icon) => icon.id === "languages"),
    hobbies: ICONS.find((icon) => icon.id === "hobbies"),
  };

  return (
    <motion.div
      {...fadeInTop}
      className="w-4/5 flex items-center justify-center mx-auto pb-10"
    >
      <div className="w-full xl:w-2/3 grid grid-cols-1 md:grid-cols-2 py-10 box-border gap-16">
        {/* Education */}
        <div className="flex flex-col gap-1">
          <div className="flex flex-row gap-4 min-h-8 items-center">
            <div className="w-5 lg:w-8">
              {iconMap.education && (
                <AboutBottomIcon icon={iconMap.education} />
              )}
            </div>
            <h3 className="text-[#39EEFA] text-base">Education</h3>
          </div>

          <div className="flex flex-col font-manrope h-fit gap-1 ml-9 lg:ml-12">
            <p className="text-white text-sm">
              University Indraprasta PGRI{" "}
              <span className="text-zinc-400">(2021-2025)</span>
            </p>
            <p className="text-zinc-400 text-sm">
              Computer Science - IPK 3.75/4.0
            </p>
          </div>
        </div>
        {/* Experience */}
        <div className="flex flex-col gap-1">
          <div className="flex flex-row gap-4 min-h-8 items-center">
            <div className="w-5 lg:w-6">
              {iconMap.experience && (
                <AboutBottomIcon icon={iconMap.experience} />
              )}
            </div>
            <h3 className="text-[#39EEFA] text-base">
              Experience & Certificate
            </h3>
          </div>

          <div className="flex flex-col font-manrope h-fit gap-1 ml-9 lg:ml-11">
            <ul className="list-disc list-outside space-y-1 pl-4">
              <li className="text-white text-sm">
                Internship{" "}
                <span className="text-zinc-400">
                  (2024) | SMK 28 OKTOBER.II
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* Languages */}
        <div className="flex flex-col gap-1">
          <div className="flex flex-row gap-4 min-h-8 items-center">
            <div className="w-5 lg:w-7">
              {iconMap.languages && (
                <AboutBottomIcon icon={iconMap.languages} />
              )}
            </div>
            <h3 className="text-[#39EEFA] text-base">Languages</h3>
          </div>

          <div className="flex flex-col font-manrope h-fit gap-1 ml-9 lg:ml-11 w-fit">
            <AboutLanguages />
          </div>
        </div>
        {/* Hobbies */}
        <div className="flex flex-col gap-1">
          <div className="flex flex-row gap-4 min-h-8 items-center">
            <div className="w-5 lg:w-7">
              {iconMap.hobbies && <AboutBottomIcon icon={iconMap.hobbies} />}
            </div>
            <h3 className="text-[#39EEFA] text-base">Hobbies & Interest</h3>
          </div>

          <div className="flex flex-row flex-wrap font-bold ml-10 xl:ml-12 gap-4">
            <AboutHobbies />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
