import stomachSvg from "../../assets/icons/healthicons/body/stomach.svg?raw";
import femaleReproductiveSystemSvg from "../../assets/icons/healthicons/body/female-reproductive_system.svg?raw";
import heartOrganSvg from "../../assets/icons/healthicons/body/heart-organ.svg?raw";
import eyeSvg from "../../assets/icons/healthicons/body/eye.svg?raw";
import neurologySvg from "../../assets/icons/healthicons/body/neurology.svg?raw";
import earSvg from "../../assets/icons/healthicons/body/ear.svg?raw";
import toothSvg from "../../assets/icons/healthicons/body/tooth.svg?raw";
import kidneysSvg from "../../assets/icons/healthicons/body/kidneys.svg?raw";
import jointsSvg from "../../assets/icons/healthicons/body/joints.svg?raw";
import bodySvg from "../../assets/icons/healthicons/body/body.svg?raw";
import boySvg from "../../assets/icons/healthicons/people/boy-0105y.svg?raw";
import dermatologySvg from "../../assets/icons/healthicons/specialties/dermatology.svg?raw";

const healthIconSvgs = {
  stomach: stomachSvg,
  "boy-0105y": boySvg,
  "female-reproductive-system": femaleReproductiveSystemSvg,
  "heart-organ": heartOrganSvg,
  eye: eyeSvg,
  dermatology: dermatologySvg,
  neurology: neurologySvg,
  ear: earSvg,
  tooth: toothSvg,
  kidneys: kidneysSvg,
  joints: jointsSvg,
  body: bodySvg,
} as const;

export type HealthIconName = keyof typeof healthIconSvgs;

export function HealthIcon({
  name,
  className,
}: {
  name: HealthIconName;
  className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center [&>svg]:block [&>svg]:h-full [&>svg]:w-full ${className}`}
      dangerouslySetInnerHTML={{ __html: healthIconSvgs[name] }}
    />
  );
}
