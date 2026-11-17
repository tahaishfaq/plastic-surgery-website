export const doctorImages = {
  nadiyaTariq: "/images/doctors/dr-nadiya-tariq.png",
  mufassarNishatRana: "/images/doctors/dr-mufassar-nishat-rana.png",
  muhammadAamirAdnan: "/images/doctors/dr-muhammad-aamir-adnan.png",
  rasheedUllahKhanKhattak: "/images/doctors/dr-rasheed.png",
};

export const doctorsPageContent = {
  isFinalized: true,
  hero: {
    title: "Our Clinical Team",
    description:
      "Meet the surgeons and specialists behind Rahman Plastic Surgery in Islamabad, Lahore, and Multan.",
  },
};

export const doctors = [
  {
    id: "nadiya-tariq",
    name: "Dr. Nadiya Tariq",
    role: "Consultant Plastic Surgeon",
    credentials: "MBBS | FCPS",
    branchId: "islamabad",
    branchLabel: "Head of Department, Islamabad Branch",
    bio: "Consultant plastic surgeon and head of department at the Islamabad branch of Rahman Plastic Surgery.",
    image: {
      src: doctorImages.nadiyaTariq,
      alt: "Dr. Nadiya Tariq, Consultant Plastic Surgeon and Head of Department at the Islamabad branch.",
      className: "object-top",
    },
  },
  {
    id: "mufassar-nishat-rana",
    name: "Prof. Dr. Mufassar Nishat Rana",
    role: "Consultant Plastic Surgeon",
    credentials: "MBBS, FCPS (PAK), FACS (USA)",
    branchId: "lahore",
    branchLabel: "Head of Department, Lahore Branch",
    focus: "Tummy tuck, liposuction, and nose reshaping.",
    bio: "Consultant plastic surgeon and head of department at the Lahore branch, with a clinical focus on tummy tuck, liposuction, and nose reshaping.",
    image: {
      src: doctorImages.mufassarNishatRana,
      alt: "Prof. Dr. Mufassar Nishat Rana, Consultant Plastic Surgeon and Head of Department at the Lahore branch.",
      className: "object-[center_22%]",
    },
  },
  {
    id: "muhammad-aamir-adnan",
    name: "Dr. Muhammad Aamir Adnan",
    role: "Consultant Plastic Surgeon",
    credentials: "MBBS, MS Plastic Surgery",
    branchId: "multan",
    branchLabel: "Head of Department, Multan Branch",
    bio: "Consultant plastic surgeon and head of department at the Multan branch of Rahman Plastic Surgery.",
    image: {
      src: doctorImages.muhammadAamirAdnan,
      alt: "Dr. Muhammad Aamir Adnan, Consultant Plastic Surgeon and Head of Department at the Multan branch.",
      className: "object-top",
    },
  },
  {
    id: "rasheed-ullah-khan-khattak",
    name: "Dr. Rasheed Ullah Khan Khattak",
    role: "Assistant Professor, Anesthesia",
    credentials: "",
    bio: "Supports safe anesthesia planning and perioperative care for surgical patients at Rahman Plastic Surgery.",
    image: {
      src: doctorImages.rasheedUllahKhanKhattak,
      alt: "Dr. Rasheed Ullah Khan Khattak, Assistant Professor Anesthesia at Rahman Plastic Surgery.",
      className: "object-center",
    },
  },
];
