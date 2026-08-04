import resumePDF from "/Tsedeniya_Gashaw_CV.pdf";

function Resume() {
  return (
    <iframe
      src={resumePDF}
      title="Resume"
      className="w-screen h-screen border-0"
    />
  );
}

export default Resume;