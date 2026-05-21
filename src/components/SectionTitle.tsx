import MotionWrapper from "./MotionWrapper";

interface SectionTitleProps {
  children: string;
  id?: string;
}

export default function SectionTitle({ children, id }: SectionTitleProps) {
  return (
    <MotionWrapper>
      <h2 id={id} className="section-title">
        {children}
      </h2>
    </MotionWrapper>
  );
}
