const journeyImage = (filename) =>
  `/images/patient journey/${filename}`.replace(/ /g, "%20");

export const patientJourneyGalleryContent = {
  eyebrow: "Visual Guide",
  title: "Patient journey gallery",
  description:
    "A visual walkthrough of the clinic visit, from consultation and arrival through recovery, follow-up, and return-home planning.",
  steps: [
    {
      id: "consultation-day",
      title: "Consultation day",
      description:
        "Your visit begins with a private consultation where goals, medical history, and treatment expectations are discussed.",
      src: journeyImage("Consultation Day.png"),
      alt: "Surgeon and patient talking during a private consultation at the clinic.",
      width: 1122,
      height: 1402,
    },
    {
      id: "arrival-welcome",
      title: "Arrival and clinic welcome",
      description:
        "On arrival, the team welcomes you and guides you through the clinic with comfort and privacy in mind.",
      src: journeyImage("Clinic Welcome .png"),
      alt: "Patient being welcomed into the clinic reception area.",
      width: 1122,
      height: 1402,
    },
    {
      id: "pre-operative-review",
      title: "Pre-operative review",
      description:
        "Before surgery, final assessments and preparation steps are completed so you understand the plan and feel ready.",
      src: journeyImage("Pre-operative Review.png"),
      alt: "Clinician reviewing pre-operative details with a patient.",
      width: 1122,
      height: 1402,
    },
    {
      id: "recovery-support",
      title: "Recovery support",
      description:
        "After the procedure, you receive recovery guidance, rest support, and clear post-operative care instructions.",
      src: journeyImage("Recovery Support .png"),
      alt: "Patient resting with recovery support after a procedure.",
      width: 1122,
      height: 1402,
    },
    {
      id: "follow-up-visit",
      title: "Follow-up visit",
      description:
        "A follow-up visit helps monitor healing and gives the surgeon space to guide your next recovery steps.",
      src: journeyImage("Follow-up Visit .png"),
      alt: "Follow-up consultation to check healing progress.",
      width: 1122,
      height: 1402,
    },
    {
      id: "return-home",
      title: "Return-home planning",
      description:
        "Before you leave, you receive aftercare guidance, travel advice, and recovery instructions for the weeks ahead.",
      src: journeyImage("Return Home Planning.png"),
      alt: "Patient reviewing return-home and aftercare guidance with the team.",
      width: 1122,
      height: 1402,
    },
  ],
};
