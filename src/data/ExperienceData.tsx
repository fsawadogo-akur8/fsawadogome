import React, { ReactNode } from "react";
import { TranslationKey } from "@/i18n/translations";

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: ReactNode;
  isActive?: boolean;
  technologies: string[];
}

// Function to create experience data using translations
export const createExperienceData = (t: (key: TranslationKey) => string): ExperienceItem[] => [
  {
    title: t("backendDeveloper"),
    company: "Metro Inc (Jean Coutu)",
    period: "05/2025 - " + t("current"),
    description: (
      <ul className="list-disc pl-4 space-y-1.5 mt-2">
        <li>{t("metroDescription1")}</li>
        <li>{t("metroDescription2")}</li>
        <li>{t("metroDescription3")}</li>
        <li>{t("metroDescription4")}</li>
      </ul>
    ),
    isActive: true,
    technologies: [
      t("metroTech1"),
      t("metroTech2"),
      t("metroTech3"),
      t("metroTech4"),
      t("metroTech5"),
      t("metroTech6"),
      t("metroTech7")
    ]
  },
  {
    title: t("backendDeveloper"),
    company: "Astus Inc.",
    period: "02/2025 - " + t("current"),
    description: (
      <ul className="list-disc pl-4 space-y-1.5 mt-2">
        <li>{t("astusDescription1")}</li>
        <li>{t("astusDescription2")}</li>
        <li>{t("astusDescription3")}</li>
        <li>{t("astusDescription4")}</li>
        <li>{t("astusDescription5")}</li>
      </ul>
    ),
    isActive: true,
    technologies: [
      t("astusTech1"),
      t("astusTech2"),
      t("astusTech3"),
      t("astusTech4"),
      t("astusTech5"),
      t("astusTech6"),
      t("astusTech7"),
      t("astusTech8")
    ]
  },
  {
    title: t("fullstackDeveloper"),
    company: "Beeye",
    period: "07/2023 - 10/2023",
    description: (
      <ul className="list-disc pl-4 space-y-1.5 mt-2">
        <li>{t("beeyeDescription1")}</li>
        <li>{t("beeyeDescription2")}</li>
        <li>{t("beeyeDescription3")}</li>
        <li>{t("beeyeDescription4")}</li>
      </ul>
    ),
    technologies: [
      t("beeyeTech1"),
      t("beeyeTech2"),
      t("beeyeTech3"),
      t("beeyeTech4"),
      t("beeyeTech5"),
      t("beeyeTech6")
    ]
  },
  {
    title: t("backendDeveloper"),
    company: "Ubisoft",
    period: "10/2020 - 07/2023",
    description: (
      <ul className="list-disc pl-4 space-y-1.5 mt-2">
        <li>{t("ubisoftDescription1")}</li>
        <li>{t("ubisoftDescription2")}</li>
        <li>{t("ubisoftDescription3")}</li>
        <li>{t("ubisoftDescription4")}</li>
        <li>{t("ubisoftDescription5")}</li>
        <li>{t("ubisoftDescription6")}</li>
      </ul>
    ),
    technologies: [
      t("ubisoftTech1"),
      t("ubisoftTech2"),
      t("ubisoftTech3"),
      t("ubisoftTech4"),
      t("ubisoftTech5"),
      t("ubisoftTech6"),
      t("ubisoftTech7"),
      t("ubisoftTech8"),
      t("ubisoftTech9"),
      t("ubisoftTech10")
    ]
  },
  {
    title: t("softwareDeveloper"),
    company: "CAE Inc.",
    period: "02/2017 - 09/2020",
    description: (
      <ul className="list-disc pl-4 space-y-1.5 mt-2">
        <li>{t("caeDescription1")}</li>
        <li>{t("caeDescription2")}</li>
        <li>{t("caeDescription3")}</li>
        <li>{t("caeDescription4")}</li>
        <li>{t("caeDescription5")}</li>
      </ul>
    ),
    technologies: [
      t("caeTech1"),
      t("caeTech2"),
      t("caeTech3"),
      t("caeTech4"),
      t("caeTech5"),
      t("caeTech6"),
      t("caeTech7")
    ]
  },
  {
    title: t("webDeveloper"),
    company: "Multimedia Solutions and Consulting",
    period: "09/2016 - 02/2017",
    description: (
      <ul className="list-disc pl-4 space-y-1.5 mt-2">
        <li>{t("multimediaDescription1")}</li>
        <li>{t("multimediaDescription2")}</li>
        <li>{t("multimediaDescription3")}</li>
        <li>{t("multimediaDescription4")}</li>
        <li>{t("multimediaDescription5")}</li>
      </ul>
    ),
    technologies: [
      t("multimediaTech1"),
      t("multimediaTech2"),
      t("multimediaTech3")
    ]
  },
  {
    title: t("internDeveloper"),
    company: "Industrielle Alliance",
    period: "05/2016 - 08/2016",
    description: (
      <ul className="list-disc pl-4 space-y-1.5 mt-2">
        <li>{t("industrielleDescription1")}</li>
        <li>{t("industrielleDescription2")}</li>
        <li>{t("industrielleDescription3")}</li>
        <li>{t("industrielleDescription4")}</li>
      </ul>
    ),
    technologies: [
      t("industrielleTech1"),
      t("industrielleTech2"),
      t("industrielleTech3")
    ]
  },
  {
    title: t("internDeveloper"),
    company: "Matrox",
    period: "05/2015 - 12/2015",
    description: (
      <ul className="list-disc pl-4 space-y-1.5 mt-2">
        <li>{t("matroxDescription1")}</li>
        <li>{t("matroxDescription2")}</li>
        <li>{t("matroxDescription3")}</li>
        <li>{t("matroxDescription4")}</li>
      </ul>
    ),
    technologies: [
      t("matroxTech1"),
      t("matroxTech2")
    ]
  }
];
