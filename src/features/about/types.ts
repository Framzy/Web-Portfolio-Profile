export type HobbiesItem = {
  src: string;
  label: string;
};

export type LanguagesItem = {
  label: string;
  percentage: number;
};

export type AboutBottomIcon = {
  id: "education" | "experience" | "languages" | "hobbies";
  src: string;
};

export type PersonalDescription = string;
