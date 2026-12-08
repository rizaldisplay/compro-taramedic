import { useState, type FormEvent, type ReactNode } from "react";
import { LocalizedLink as Link, LocalizedTree, useLocale } from "@/lib/i18n";
import { Send, LockKeyhole, CheckCircle2, AlertCircle, ChevronLeft, ChevronRight, UserRound, Building2 } from "lucide-react";
import { useSubmitLead, type LeadDetails, type LeadSubmission } from "@/lib/api-client";

const field = "w-full rounded-lg border border-[#D6E4EE] bg-white px-3.5 py-3 text-[14px] text-[#102A43] placeholder:text-[#93A5B6] outline-none transition focus:border-[#01A5D0] focus:ring-2 focus:ring-[#01A5D0]/20";
const label = "mb-1.5 block text-[13px] font-medium text-[#17354F]";
type FormState = { name: string; clinic: string; position: string; email: string; whatsapp: string; clinicType: string; branches: string; website: string; consultationTopic: string; message: string; consent: boolean; operationalStatus: string; address: string; city: string; province: string; doctors: string; nurses: string; patients: string; currentSystemStatus: string; currentSystemName: string; usageDuration: string; systemChallenges: string; supportingApplications: string; disconnectedProcesses: string; manualProcesses: string; reasons: string[]; operationalProblems: string; improvementPriorities: string; integrationRequirements: string; modules: string[]; specialRequirements: string; demoMethod: string; meetingPlatform: string; onsiteAddress: string; onsiteCity: string; onsiteProvince: string; mapsUrl: string; locationNotes: string; preferredDate: string; preferredTime: string; noSchedule: boolean };
const initial: FormState = { name: "", clinic: "", position: "", email: "", whatsapp: "", clinicType: "", branches: "", website: "", consultationTopic: "", message: "", consent: false, operationalStatus: "", address: "", city: "", province: "", doctors: "", nurses: "", patients: "", currentSystemStatus: "", currentSystemName: "", usageDuration: "", systemChallenges: "", supportingApplications: "", disconnectedProcesses: "", manualProcesses: "", reasons: [], operationalProblems: "", improvementPriorities: "", integrationRequirements: "", modules: [], specialRequirements: "", demoMethod: "online", meetingPlatform: "flexible", onsiteAddress: "", onsiteCity: "", onsiteProvince: "", mapsUrl: "", locationNotes: "", preferredDate: "", preferredTime: "flexible", noSchedule: false };
function isValidIndonesianMobile(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("62")) digits = `0${digits.slice(2)}`;
  else if (!digits.startsWith("0")) digits = `0${digits}`;
  return /^08\d{8,12}$/.test(digits);
}
function isValidHttpUrl(value: string) {
  try { const url = new URL(value); return url.protocol === "https:" || url.protocol === "http:"; } catch { return false; }
}
const choices = {
  id: {
    clinic: [
      { value: "Klinik Pratama", label: "Klinik Pratama" },
      { value: "Klinik Utama", label: "Klinik Utama" },
      { value: "Klinik Spesialis", label: "Klinik Spesialis" },
      { value: "Klinik Gigi", label: "Klinik Gigi" },
      { value: "Klinik Mata", label: "Klinik Mata" },
      { value: "Lainnya", label: "Lainnya" },
    ],
    reasons: [
      { value: "Fasilitas baru akan beroperasi", label: "Fasilitas baru akan beroperasi" },
      { value: "Memulai digitalisasi operasional", label: "Memulai digitalisasi operasional" },
      { value: "Sistem saat ini belum memenuhi kebutuhan", label: "Sistem saat ini belum memenuhi kebutuhan" },
      { value: "Mempertimbangkan pergantian sistem", label: "Mempertimbangkan pergantian sistem" },
      { value: "Membutuhkan integrasi antarbagian", label: "Membutuhkan integrasi antarbagian" },
      { value: "Membutuhkan fitur atau modul tambahan", label: "Membutuhkan fitur atau modul tambahan" },
      { value: "Meningkatkan efisiensi operasional", label: "Meningkatkan efisiensi operasional" },
      { value: "Mengembangkan layanan atau cabang", label: "Mengembangkan layanan atau cabang" },
      { value: "Alasan lainnya", label: "Alasan lainnya" },
    ],
    modules: [
      { value: "Pendaftaran dan Antrean", label: "Pendaftaran dan Antrean" },
      { value: "Rekam Medis Elektronik", label: "Rekam Medis Elektronik" },
      { value: "Pemeriksaan Perawat", label: "Pemeriksaan Perawat" },
      { value: "Pemeriksaan Dokter", label: "Pemeriksaan Dokter" },
      { value: "Tindakan Klinis", label: "Tindakan Klinis" },
      { value: "Farmasi", label: "Farmasi" },
      { value: "Laboratorium", label: "Laboratorium" },
      { value: "Radiologi", label: "Radiologi" },
      { value: "Kasir dan Keuangan", label: "Kasir dan Keuangan" },
      { value: "Persediaan dan Pengadaan", label: "Persediaan dan Pengadaan" },
      { value: "Laporan dan Dashboard", label: "Laporan dan Dashboard" },
      { value: "Integrasi Layanan Kesehatan", label: "Integrasi Layanan Kesehatan" },
      { value: "Gambaran Keseluruhan Sistem", label: "Gambaran Keseluruhan Sistem" },
      { value: "Belum Menentukan Kebutuhan", label: "Belum Menentukan Kebutuhan" },
    ],
    operational: {
      operating: "Sudah beroperasi",
      preparing: "Dalam tahap persiapan pembukaan",
      not_operating: "Belum beroperasi",
      expanding: "Sedang mengembangkan layanan atau cabang",
    },
    system: {
      using_clinic_system: "Sudah menggunakan sistem informasi klinik",
      using_separate_apps: "Menggunakan beberapa aplikasi terpisah",
      manual_records: "Masih menggunakan pencatatan manual",
      no_system: "Belum memiliki sistem informasi",
      evaluating_alternatives: "Sedang mengevaluasi sistem alternatif",
    },
    duration: {
      under_1_year: "Kurang dari 1 tahun",
      "1_to_2_years": "1–2 tahun",
      "3_to_5_years": "3–5 tahun",
      over_5_years: "Lebih dari 5 tahun",
      not_applicable: "Tidak relevan",
    },
    topics: {
      product_information: "Informasi produk TARAMEDIC",
      features_modules: "Fitur dan modul sistem",
      pricing: "Harga dan paket layanan",
      implementation: "Implementasi sistem",
      healthcare_integration: "Integrasi layanan kesehatan",
      clinic_consultation: "Konsultasi kebutuhan klinik",
      business_partnership: "Kerja sama bisnis",
      other: "Lainnya",
    },
  },
  en: {
    clinic: [
      { value: "Klinik Pratama", label: "Primary clinic" },
      { value: "Klinik Utama", label: "Main clinic" },
      { value: "Klinik Spesialis", label: "Specialty clinic" },
      { value: "Klinik Gigi", label: "Dental clinic" },
      { value: "Klinik Mata", label: "Eye clinic" },
      { value: "Lainnya", label: "Other" },
    ],
    reasons: [
      { value: "Fasilitas baru akan beroperasi", label: "Opening a new facility" },
      { value: "Memulai digitalisasi operasional", label: "Beginning operational digitalization" },
      { value: "Sistem saat ini belum memenuhi kebutuhan", label: "The current system does not meet requirements" },
      { value: "Mempertimbangkan pergantian sistem", label: "Considering a system change" },
      { value: "Membutuhkan integrasi antarbagian", label: "Integrating facility departments" },
      { value: "Membutuhkan fitur atau modul tambahan", label: "Adding features or modules" },
      { value: "Meningkatkan efisiensi operasional", label: "Improving operational efficiency" },
      { value: "Mengembangkan layanan atau cabang", label: "Expanding services or locations" },
      { value: "Alasan lainnya", label: "Other" },
    ],
    modules: [
      { value: "Pendaftaran dan Antrean", label: "Registration and queue management" },
      { value: "Rekam Medis Elektronik", label: "Electronic medical records" },
      { value: "Pemeriksaan Perawat", label: "Nursing examinations" },
      { value: "Pemeriksaan Dokter", label: "Physician examinations" },
      { value: "Tindakan Klinis", label: "Clinical procedures" },
      { value: "Farmasi", label: "Pharmacy" },
      { value: "Laboratorium", label: "Laboratory" },
      { value: "Radiologi", label: "Radiology" },
      { value: "Kasir dan Keuangan", label: "Billing and finance" },
      { value: "Persediaan dan Pengadaan", label: "Inventory and procurement" },
      { value: "Laporan dan Dashboard", label: "Reports and dashboards" },
      { value: "Integrasi Layanan Kesehatan", label: "Healthcare integrations" },
      { value: "Gambaran Keseluruhan Sistem", label: "System overview" },
      { value: "Belum Menentukan Kebutuhan", label: "Requirements not yet determined" },
    ],
    operational: {
      operating: "Currently operating",
      preparing: "Preparing to open",
      not_operating: "Not yet operating",
      expanding: "Expanding services or locations",
    },
    system: {
      using_clinic_system: "Using a clinic information system",
      using_separate_apps: "Using several separate applications",
      manual_records: "Still using manual records",
      no_system: "No information system in place",
      evaluating_alternatives: "Evaluating alternative systems",
    },
    duration: {
      under_1_year: "Under 1 year",
      "1_to_2_years": "1–2 years",
      "3_to_5_years": "3–5 years",
      over_5_years: "Over 5 years",
      not_applicable: "Not applicable",
    },
    topics: {
      product_information: "TARAMEDIC product information",
      features_modules: "Features and modules",
      pricing: "Pricing and service plans",
      implementation: "System implementation",
      healthcare_integration: "Healthcare integrations",
      clinic_consultation: "Facility needs consultation",
      business_partnership: "Business partnership",
      other: "Other",
    },
  },
};

const copy = {
  id: {
    contactTitle: "Mari diskusikan kebutuhan klinik",
    contactDesc: "Ceritakan topik yang ingin dibahas. Tim kami akan meninjau pesan dan menindaklanjuti melalui WhatsApp bila dicantumkan, atau email.",
    demoTitle: "Kenali Kebutuhan Operasional",
    demoDesc: "Lengkapi informasi berikut agar demonstrasi dapat dipersiapkan sesuai profil, kondisi, dan kebutuhan fasilitas pelayanan kesehatan.",
    steps: ["Penanggung Jawab & Fasilitas", "Sistem Saat Ini", "Kebutuhan Operasional", "Demonstrasi & Jadwal", "Periksa Kembali"],
    next: "Lanjut",
    back: "Kembali",
    send: "Kirim Permintaan Demo",
    loadingDemo: "Mengirim Permintaan...",
    topic: "Topik konsultasi",
    message: "Pesan atau pertanyaan",
    phoneOptional: "WhatsApp (opsional)",
    required: "Wajib diisi",
    success: "Permintaan berhasil dicatat",
    pending: "Pengiriman formulir belum berarti jadwal demonstrasi terkonfirmasi. Jadwal ditetapkan setelah koordinasi dengan tim TARAMEDIC. Formulir tidak mengirim pesan WhatsApp secara otomatis.",
    scheduleHelper: "Tanggal dan waktu merupakan preferensi awal. Tim TARAMEDIC akan menghubungi untuk koordinasi dan konfirmasi jadwal.",
    demoFollowUpTitle: "Informasi Tindak Lanjut",
    demoFollowUp: "Setelah permintaan diterima, tim TARAMEDIC akan meninjau informasi yang disampaikan dan menghubungi melalui nomor WhatsApp yang dicantumkan untuk membahas kebutuhan serta mengonfirmasi jadwal demonstrasi. Pastikan nomor WhatsApp aktif dan dapat dihubungi.",
    demoSuccess: "Permintaan Demo Berhasil Dikirim",
    demoSuccessBody: "Terima kasih atas ketertarikan terhadap TARAMEDIC. Permintaan demonstrasi telah berhasil diterima. Tim TARAMEDIC akan meninjau informasi dan kebutuhan fasilitas, kemudian menghubungi melalui nomor WhatsApp yang dicantumkan untuk membahas tindak lanjut dan konfirmasi jadwal demonstrasi.",
    demoNextTitle: "Apa yang Perlu Dilakukan Selanjutnya?",
    demoNextSteps: [
      ["Pastikan Nomor WhatsApp Aktif", "Pastikan nomor yang dicantumkan dapat menerima pesan atau panggilan."],
      ["Tunggu Komunikasi dari Tim TARAMEDIC", "Tim TARAMEDIC akan menghubungi melalui nomor WhatsApp terdaftar untuk menindaklanjuti permintaan."],
      ["Koordinasikan Jadwal", "Diskusikan waktu, metode, dan teknis demonstrasi bersama tim TARAMEDIC."],
      ["Ikuti Sesi Demonstrasi", "Demonstrasi dilaksanakan setelah jadwal dan teknis pelaksanaan disepakati."],
    ],
    demoClosing: "Tidak perlu mengirimkan permintaan demo kembali selama permintaan sebelumnya masih dalam proses tindak lanjut.",
    consent: "Saya menyetujui pemrosesan informasi ini untuk penanganan dan tindak lanjut permintaan sesuai Kebijakan Privasi.",
    errors: {
      name: "Masukkan nama minimal 2 karakter.",
      clinic: "Nama klinik atau organisasi wajib diisi.",
      email: "Masukkan alamat email yang valid.",
      whatsapp: "Masukkan nomor WhatsApp Indonesia yang valid.",
      clinicType: "Pilih jenis fasilitas.",
      topic: "Pilih topik konsultasi.",
      message: "Pesan wajib diisi.",
      consent: "Persetujuan diperlukan untuk mengirim formulir.",
      required: "Wajib diisi.",
    },
    demoErrors: {
      name: "Masukkan nama lengkap.",
      clinic: "Masukkan nama fasilitas pelayanan kesehatan.",
      email: "Masukkan alamat email aktif yang valid.",
      whatsapp: "Masukkan nomor WhatsApp Indonesia yang valid.",
      clinicType: "Pilih jenis fasilitas pelayanan kesehatan.",
      consent: "Persetujuan pemrosesan informasi wajib diberikan.",
      required: "Lengkapi informasi ini.",
    },
    consentTitle: "Persetujuan pemrosesan informasi",
    review: "Periksa kembali seluruh informasi sebelum mengirim permintaan. Informasi dapat diubah sebelum dikirim.",
    home: "Kembali ke Beranda",
  },
  en: {
    contactTitle: "Let’s discuss your clinic’s needs",
    contactDesc: "Tell us what you’d like to discuss. Our team will review your message and follow up by WhatsApp if provided, or email.",
    demoTitle: "Understand Operational Requirements",
    demoDesc: "Provide the information below so the demonstration can be prepared around the facility profile, current setup, and operational requirements.",
    steps: ["Contact & Facility", "Current System", "Operational Needs", "Demo & Schedule", "Review"],
    next: "Continue",
    back: "Back",
    send: "Submit Demo Request",
    loadingDemo: "Submitting Request...",
    topic: "Consultation topic",
    message: "Message or question",
    phoneOptional: "WhatsApp (optional)",
    required: "Required",
    success: "Request received",
    pending: "Submitting the form does not confirm the demonstration schedule. The schedule is set after coordination with the TARAMEDIC team. The form does not send WhatsApp messages automatically.",
    scheduleHelper: "Requested dates and times are initial preferences. The TARAMEDIC team will contact the listed number to coordinate and confirm the schedule.",
    demoFollowUpTitle: "Follow-up Information",
    demoFollowUp: "After the request is received, the TARAMEDIC team will review the submitted information and contact the listed WhatsApp number to discuss requirements and confirm the demonstration schedule. Please ensure the number is active and reachable.",
    demoSuccess: "Demo Request Submitted Successfully",
    demoSuccessBody: "Thank you for your interest in TARAMEDIC. The demonstration request has been received. The team will review the facility information and requirements, then contact the listed WhatsApp number to discuss next steps and confirm a schedule.",
    demoNextTitle: "What Happens Next?",
    demoNextSteps: [
      ["Keep the WhatsApp Number Active", "Make sure the listed number can receive messages or calls."],
      ["Wait for the TARAMEDIC Team", "The team will contact the listed WhatsApp number to follow up on the request."],
      ["Coordinate the Schedule", "Discuss the timing, method, and technical details with the TARAMEDIC team."],
      ["Attend the Demonstration", "The demonstration takes place after the schedule and delivery details are agreed."],
    ],
    demoClosing: "There is no need to submit another demo request while the current request is being followed up.",
    consent: "I agree to the processing of this information to handle and follow up on the request under the Privacy Policy.",
    errors: {
      name: "Enter a name with at least 2 characters.",
      clinic: "Clinic or organization name is required.",
      email: "Enter a valid email address.",
      whatsapp: "Enter a valid Indonesian WhatsApp number.",
      clinicType: "Select a facility type.",
      topic: "Select a consultation topic.",
      message: "A message is required.",
      consent: "Consent is required to submit this form.",
      required: "This field is required.",
    },
    demoErrors: {
      name: "Enter a full name.",
      clinic: "Enter the healthcare facility name.",
      email: "Enter a valid, active email address.",
      whatsapp: "Enter a valid Indonesian WhatsApp number.",
      clinicType: "Select a healthcare facility type.",
      consent: "Consent to information processing is required.",
      required: "Complete this field.",
    },
    consentTitle: "Information processing consent",
    review: "Review all information before submitting the request. Details can be changed before submission.",
    home: "Back to Home",
  },
};
const discoveryErrors = {
  id: {
    currentSystemStatus: "Pilih kondisi penggunaan sistem saat ini.",
    currentSystemName: "Masukkan nama sistem yang digunakan.",
    usageDuration: "Pilih lama penggunaan sistem.",
    separateApps: "Sebutkan aplikasi yang digunakan atau proses yang belum terintegrasi.",
    manualProcesses: "Jelaskan proses yang masih dikelola secara manual.",
    reasons: "Pilih alasan utama mencari atau mengevaluasi sistem informasi.",
    modules: "Pilih fitur atau modul yang ingin dipelajari.",
    mapsUrl: "Masukkan tautan Google Maps yang valid (http atau https).",
  },
  en: {
    currentSystemStatus: "Select the current system setup.",
    currentSystemName: "Enter the name of the system in use.",
    usageDuration: "Select how long the system has been used.",
    separateApps: "List the applications in use or describe processes that are not integrated.",
    manualProcesses: "Describe processes still managed manually.",
    reasons: "Select the main reason for seeking or evaluating an information system.",
    modules: "Select the features or modules to explore.",
    mapsUrl: "Enter a valid Google Maps link (http or https).",
  },
};

export function LeadForm({ type, selectedPackage }: { type: "demo" | "consultation"; selectedPackage?: string }) {
  const locale = useLocale(); const en = locale === "en"; const t = copy[locale]; const c = choices[locale];
  const formErrors = type === "demo" ? t.demoErrors : t.errors;
  const v = discoveryErrors[locale];
  const submit = useSubmitLead(); const [form, setForm] = useState<FormState>({ ...initial, message: selectedPackage ? `${en ? "Package of interest" : "Paket yang diminati"}: ${selectedPackage}` : "" });
  const [submissionKey] = useState(() => crypto.randomUUID());
  const [step, setStep] = useState(0); const [errors, setErrors] = useState<Record<string, string>>({}); const [done, setDone] = useState(false);
  const update = (key: keyof FormState, value: string | boolean | string[]) => setForm((old) => ({ ...old, [key]: value }));
  const validate = (current: number) => {
    const err: Record<string, string> = {};
    if (current === 0 || type === "consultation") {
      if (form.name.trim().length < 2) err.name = formErrors.name;
      if (form.clinic.trim().length < 2) err.clinic = formErrors.clinic;
      if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = formErrors.email;
      if (type === "demo" && !isValidIndonesianMobile(form.whatsapp)) err.whatsapp = formErrors.whatsapp;
      if (type === "consultation" && form.whatsapp && !isValidIndonesianMobile(form.whatsapp)) err.whatsapp = formErrors.whatsapp;
    }
    if (type === "consultation") { if (!form.consultationTopic) err.consultationTopic = t.errors.topic; if (form.message.trim().length < 3) err.message = t.errors.message; if (!form.consent) err.consent = t.errors.consent; }
    if (type === "demo" && current === 0) {
      if (!form.clinicType) err.clinicType = formErrors.clinicType;
      if (!form.operationalStatus) err.operationalStatus = formErrors.required;
      if (!form.address.trim()) err.address = formErrors.required;
      if (!form.city.trim()) err.city = formErrors.required;
      if (!form.province.trim()) err.province = formErrors.required;
      const counts: Array<[keyof FormState, string, number]> = [["branches", "branches", 10000], ["doctors", "doctors", 100000], ["nurses", "nurses", 100000], ["patients", "patients", 1000000]];
      counts.forEach(([key, name, max]) => { const value = String(form[key]); if (value && (!Number.isInteger(Number(value)) || Number(value) < (name === "branches" ? 1 : 0) || Number(value) > max)) err[name] = en ? "Enter a valid whole number." : "Masukkan jumlah bilangan bulat yang valid."; });
    }
    if (type === "demo" && current === 1) {
      if (!form.currentSystemStatus) err.currentSystemStatus = v.currentSystemStatus;
      if (form.currentSystemStatus === "using_clinic_system") {
        if (!form.currentSystemName.trim()) err.currentSystemName = v.currentSystemName;
        if (!form.usageDuration) err.usageDuration = v.usageDuration;
      }
      if (form.currentSystemStatus === "using_separate_apps" && !form.supportingApplications.split(",").some((x) => x.trim()) && !form.disconnectedProcesses.trim()) err.supportingApplications = v.separateApps;
      if (form.currentSystemStatus === "manual_records" && !form.manualProcesses.trim()) err.manualProcesses = v.manualProcesses;
    }
    if (type === "demo" && current === 2) {
      if (!form.reasons.length) err.reasons = v.reasons;
      if (!form.modules.length) err.modules = v.modules;
    }
    if (type === "demo" && current === 3) {
      if (form.demoMethod === "online" && !form.meetingPlatform) err.meetingPlatform = formErrors.required;
      if (form.demoMethod === "onsite") {
        if (!form.onsiteAddress.trim()) err.onsiteAddress = formErrors.required;
        if (!form.onsiteCity.trim()) err.onsiteCity = formErrors.required;
        if (!form.onsiteProvince.trim()) err.onsiteProvince = formErrors.required;
        if (form.mapsUrl.trim() && !isValidHttpUrl(form.mapsUrl.trim())) err.mapsUrl = v.mapsUrl;
      }
      if (!form.noSchedule && !form.preferredDate) err.preferredDate = formErrors.required;
    }
    if (type === "demo" && current === 4 && !form.consent) err.consent = formErrors.consent;
    setErrors(err); return Object.keys(err).length === 0;
  };
  const toggle = (key: "reasons" | "modules", value: string) => update(key, form[key].includes(value) ? form[key].filter((x) => x !== value) : [...form[key], value]);
  const send = (event?: FormEvent) => {
    event?.preventDefault();
    if (type === "demo" && step < 4) {
      if (validate(step)) setStep((current) => Math.min(4, current + 1));
      return;
    }
    if (!validate(type === "demo" ? 4 : 0)) return;
    const details: LeadDetails = type === "consultation" ? { consultationTopic: form.consultationTopic as LeadDetails["consultationTopic"] } : {
      clinicType: form.clinicType, operationalStatus: form.operationalStatus as LeadDetails["operationalStatus"], address: form.address, city: form.city, province: form.province,
      doctorCount: form.doctors ? Number(form.doctors) : undefined, nurseCount: form.nurses ? Number(form.nurses) : undefined, dailyPatientVolume: form.patients ? Number(form.patients) : undefined,
      currentSystemStatus: form.currentSystemStatus as LeadDetails["currentSystemStatus"], currentSystemName: form.currentSystemStatus === "using_clinic_system" ? form.currentSystemName.trim() : undefined, usageDuration: form.currentSystemStatus === "using_clinic_system" ? form.usageDuration as LeadDetails["usageDuration"] : undefined, systemChallenges: form.systemChallenges || undefined, supportingApplications: form.currentSystemStatus === "using_separate_apps" ? form.supportingApplications.split(",").map((x) => x.trim()).filter(Boolean) : undefined, disconnectedProcesses: form.currentSystemStatus === "using_separate_apps" ? form.disconnectedProcesses || undefined : undefined, manualProcesses: form.currentSystemStatus === "manual_records" ? form.manualProcesses || undefined : undefined,
      reasonsForSystem: form.reasons, operationalProblems: form.operationalProblems || undefined, improvementPriorities: form.improvementPriorities || undefined, integrationRequirements: form.integrationRequirements || undefined, requestedModules: form.modules, specialRequirements: form.specialRequirements || undefined,
      demoMethod: form.demoMethod as LeadDetails["demoMethod"], meetingPlatform: form.demoMethod === "online" ? form.meetingPlatform as LeadDetails["meetingPlatform"] : undefined, onsiteAddress: form.demoMethod === "onsite" ? form.onsiteAddress : undefined, onsiteCity: form.demoMethod === "onsite" ? form.onsiteCity : undefined, onsiteProvince: form.demoMethod === "onsite" ? form.onsiteProvince : undefined, mapsUrl: form.demoMethod === "onsite" ? form.mapsUrl.trim() || undefined : undefined, locationNotes: form.demoMethod === "onsite" ? form.locationNotes || undefined : undefined, preferredDate: form.preferredDate || undefined, preferredTime: form.preferredTime as LeadDetails["preferredTime"], timezone: "Asia/Jakarta", noSchedule: form.noSchedule,
    };
    const payload: LeadSubmission = { name: form.name.trim(), clinic: form.clinic.trim(), position: form.position.trim() || undefined, email: form.email.trim(), whatsapp: form.whatsapp.trim() || undefined, clinicType: form.clinicType || undefined, branches: form.branches ? Number(form.branches) : undefined, needs: type === "demo" ? form.modules : undefined, message: type === "consultation" ? form.message.trim() : form.operationalProblems || undefined, consent: true, type, website: form.website, details, submissionKey };
    submit.mutate({ data: payload }, { onSuccess: () => setDone(true) });
  };
  const text = (key: keyof FormState, title: string, opts: { required?: boolean; placeholder?: string; type?: string; multiline?: boolean; helper?: string } = {}) => <Field title={title} required={opts.required} error={errors[key]} helper={opts.helper}><Input value={String(form[key])} onChange={(v) => update(key, v)} placeholder={opts.placeholder} type={opts.type} min={opts.type === "number" ? key === "branches" ? 1 : 0 : undefined} multiline={opts.multiline} testid={`input-${String(key)}`} /></Field>;
  const select = (key: keyof FormState, title: string, options: { value: string; label: string }[], required = false, placeholder = en ? "Choose an option" : "Pilih", helper?: string) => <Field title={title} required={required} error={errors[key]} helper={helper}><select className={field} value={String(form[key])} onChange={(e) => update(key, e.target.value)} data-testid={`select-${String(key)}`}><option value="">{placeholder}</option>{options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></Field>;
  const items = (key: "reasons" | "modules", title: string, options: Array<{ value: string; label: string }>, helper?: string) => <fieldset aria-describedby={errors[key] ? `${key}-error` : undefined}><legend className={label}>{title}<span className="text-[#0789AE]"> *</span></legend>{helper && <p className="mb-2 mt-1 text-[12px] leading-relaxed text-[#718599]">{helper}</p>}<div className="flex flex-wrap gap-2">{options.map(({ value, label: optionText }) => { const active = form[key].includes(value); return <button type="button" key={value} aria-pressed={active} onClick={() => toggle(key, value)} className={`rounded-full border px-3 py-2 text-[13px] transition ${active ? "border-[#01A5D0] bg-[#E5F7FB] text-[#075978]" : "border-[#D6E4EE] bg-white text-[#43596D] hover:border-[#01A5D0]"}`} data-testid={`toggle-${key}-${value}`}>{optionText}</button>; })}</div>{errors[key] && <p id={`${key}-error`} className="mt-2 text-[12px] text-[#B3263A]" role="alert">{errors[key]}</p>}</fieldset>;
  const choiceText = (options: Array<{ value: string; label: string }>, selected: string[]) => options.filter((option) => selected.includes(option.value)).map((option) => option.label).join(", ");
  if (done && type === "demo") return <LocalizedTree><section className="rounded-2xl border border-[#CFE7F2] bg-white p-7 shadow-sm md:p-9" data-testid="status-lead-success"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F7FB] text-[#0789AE]"><CheckCircle2 /></div><h2 className="mt-5 text-2xl font-bold text-[#102D49]">{t.demoSuccess}</h2><p className="mt-2 text-[14px] leading-relaxed text-[#526A83]">{t.demoSuccessBody}</p><div className="mt-6"><h3 className="text-[16px] font-bold text-[#17354F]">{t.demoNextTitle}</h3><ol className="mt-3 grid gap-3 sm:grid-cols-2">{t.demoNextSteps.map(([title, detail], index) => <li key={title} className="rounded-xl border border-[#E2EDF2] bg-[#FAFCFD] p-4"><p className="text-[13px] font-bold text-[#17354F]"><span className="mr-2 text-[#01A5D0]">{String(index + 1).padStart(2, "0")}</span>{title}</p><p className="mt-1 text-[12px] leading-relaxed text-[#60758A]">{detail}</p></li>)}</ol></div><p className="mt-4 rounded-lg bg-[#F0F8FA] p-4 text-[13px] leading-relaxed text-[#345367]">{t.pending}</p><p className="mt-4 text-[13px] leading-relaxed text-[#526A83]">{t.demoClosing}</p><Link href="/" className="mt-6 inline-flex rounded-lg bg-[#01A5D0] px-5 py-3 text-sm font-bold text-white">{t.home}</Link></section></LocalizedTree>;
  if (done) return <LocalizedTree><section className="rounded-2xl border border-[#CFE7F2] bg-white p-7 shadow-sm md:p-9" data-testid="status-lead-success"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F7FB] text-[#0789AE]"><CheckCircle2 /></div><h2 className="mt-5 text-2xl font-bold text-[#102D49]">{t.success}</h2><p className="mt-2 text-[14px] leading-relaxed text-[#526A83]">{en ? form.whatsapp ? "Thank you. Our team will review your message and follow up using the WhatsApp number you provided." : "Thank you. Our team will review your message and follow up by email." : form.whatsapp ? "Terima kasih. Tim kami akan meninjau pesan Anda dan menindaklanjuti melalui nomor WhatsApp yang Anda berikan." : "Terima kasih. Tim kami akan meninjau pesan Anda dan menindaklanjuti melalui email."}</p><Link href="/" className="mt-6 inline-flex rounded-lg bg-[#01A5D0] px-5 py-3 text-sm font-bold text-white">{en ? "Back to home" : "Kembali ke Beranda"}</Link></section></LocalizedTree>;
  const reviewRow = (title: string, value: string) => value ? <div className="border-b border-[#EAF0F4] py-3 last:border-0"><p className="text-[11px] uppercase tracking-wide text-[#718599]">{title}</p><p className="mt-1 whitespace-pre-line text-[14px] text-[#17354F]">{value}</p></div> : null;
  const optionLabel = (options: Record<string, string>, value: string) => options[value] || value;
  return <LocalizedTree><form id={type === "consultation" ? "form-contact" : "form-demo"} onSubmit={send} className="scroll-mt-24 rounded-xl border border-[#D5E3EB] bg-white p-4 shadow-[0_18px_38px_-30px_rgba(16,45,73,.45)] sm:p-6 md:p-8" noValidate data-testid="form-lead">
    {type === "consultation" ? <><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#0789AE]">{en ? "Consultation" : "Konsultasi"}</p><h2 className="mt-2 text-[22px] font-bold text-[#102D49]">{t.contactTitle}</h2><p className="mt-2 text-[13px] leading-relaxed text-[#60758A]">{t.contactDesc}</p><div className="mt-6 grid gap-4 sm:grid-cols-2">{text("name", en ? "Full name" : "Nama lengkap", { required: true, placeholder: en ? "Your name" : "Nama Anda" })}{text("clinic", en ? "Clinic / organization" : "Klinik / organisasi", { required: true, placeholder: en ? "Organization name" : "Nama organisasi" })}{text("position", en ? "Role (optional)" : "Jabatan (opsional)", { placeholder: en ? "e.g. Clinic manager" : "Contoh: Manajer Klinik" })}{text("email", "Email", { required: true, type: "email", placeholder: "nama@klinik.id" })}{text("whatsapp", t.phoneOptional, { type: "tel", placeholder: "+62 812 3456 7890" })}{select("consultationTopic", t.topic, Object.entries(c.topics).map(([value, label]) => ({ value, label })), true)}</div><div className="mt-4">{text("message", t.message, { required: true, multiline: true, placeholder: en ? "Share your question or what you would like to discuss..." : "Tuliskan pertanyaan atau kebutuhan yang ingin didiskusikan..." })}</div><input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update("website", e.target.value)} className="hidden" aria-hidden="true" />
      <p className="mt-4 rounded-lg bg-[#F4F9FB] p-4 text-[12px] leading-relaxed text-[#526A83]">{en ? "Our team will review your message. If you provide WhatsApp, we may follow up there; otherwise we will use your email." : "Tim kami akan meninjau pesan. Jika Anda mencantumkan WhatsApp, tindak lanjut dapat dilakukan melalui nomor tersebut; jika tidak, kami menggunakan email."}</p><Consent form={form} update={update} error={errors.consent} locale={locale} />
    </> : <>
      <header className="mb-6"><p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#0789AE]">{en ? "PRODUCT DEMONSTRATION" : "DEMONSTRASI PRODUK"}</p><h2 className="mt-2 text-[22px] font-bold text-[#102D49]">{t.demoTitle}</h2><p className="mt-1 text-[13px] leading-relaxed text-[#60758A]">{t.demoDesc}</p><ol className="mt-5 grid grid-cols-5 gap-1" aria-label={en ? "Form steps" : "Tahapan formulir"}>{t.steps.map((name, i) => <li key={name} className="min-w-0"><div className={`h-1.5 rounded-full ${i <= step ? "bg-[#01A5D0]" : "bg-[#E5EDF2]"}`} /><span className={`mt-2 hidden text-[10px] leading-tight sm:block ${i === step ? "font-bold text-[#075978]" : "text-[#7D8FA0]"}`}>{name}</span><span className="mt-2 block text-[10px] text-[#7D8FA0] sm:hidden">{i + 1}</span></li>)}</ol></header>
      <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update("website", e.target.value)} className="hidden" aria-hidden="true" />
      {step === 0 && <div className="space-y-5">
        <SectionTitle icon={<UserRound aria-hidden="true" className="h-5 w-5" />} title={en ? "Responsible Contact" : "Informasi Penanggung Jawab"} desc={en ? "Provide the contact details of the person responsible for coordinating the demonstration." : "Sampaikan informasi penanggung jawab fasilitas pelayanan kesehatan."} />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">{text("name", en ? "Full Name" : "Nama Lengkap", { required: true, placeholder: en ? "Enter the full name." : "Masukkan nama lengkap." })}</div>
          <div className="sm:col-span-2">{text("position", en ? "Position" : "Jabatan", { placeholder: en ? "Enter the position." : "Masukkan jabatan.", helper: en ? "Example: Facility Owner, Director, or Operations Manager." : "Contoh: Pemilik Fasilitas, Direktur, atau Manajer Operasional." })}</div>
          {text("email", en ? "Active Email Address" : "Email Aktif", { required: true, type: "email", placeholder: en ? "Enter an active email address." : "Masukkan alamat email aktif." })}
          {text("whatsapp", en ? "WhatsApp Number" : "Nomor WhatsApp", { required: true, type: "tel", placeholder: en ? "Example: 0812 3456 7890." : "Contoh: 0812 3456 7890.", helper: en ? "Keep this number active and reachable for demonstration coordination and confirmation." : "Pastikan nomor WhatsApp aktif dan dapat dihubungi untuk koordinasi serta konfirmasi demonstrasi." })}
        </div>
        <SectionTitle icon={<Building2 aria-hidden="true" className="h-5 w-5" />} title={en ? "Healthcare Facility Profile" : "Profil Fasilitas Pelayanan Kesehatan"} desc={en ? "This information helps the team understand the facility's services, operating scale, and characteristics." : "Informasi ini membantu tim memahami jenis layanan, skala operasional, dan karakteristik fasilitas."} />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">{text("clinic", en ? "Healthcare Facility Name" : "Nama Fasilitas Pelayanan Kesehatan", { required: true, placeholder: en ? "Enter the facility name." : "Masukkan nama fasilitas." })}</div>
          {select("clinicType", en ? "Healthcare Facility Type" : "Jenis Fasilitas Pelayanan Kesehatan", c.clinic, true, en ? "Select a facility type." : "Pilih jenis fasilitas.")}
          {select("operationalStatus", en ? "Operating Status" : "Status Operasional", Object.entries(c.operational).map(([value, label]) => ({ value, label })), true, en ? "Select the operating status." : "Pilih status operasional.")}
          <div className="sm:col-span-2">{text("address", en ? "Facility Address" : "Alamat Fasilitas", { required: true, placeholder: en ? "Enter the full address." : "Masukkan alamat lengkap." })}</div>
          {text("city", en ? "City or Regency" : "Kota atau Kabupaten", { required: true, placeholder: en ? "Enter the city or regency." : "Masukkan kota atau kabupaten." })}
          {text("province", en ? "Province" : "Provinsi", { required: true, placeholder: en ? "Enter the province." : "Masukkan provinsi." })}
          {text("branches", en ? "Number of Locations or Branches" : "Jumlah Lokasi atau Cabang", { type: "number", placeholder: en ? "Example: 1" : "Contoh: 1" })}
          {text("doctors", en ? "Number of Physicians" : "Jumlah Dokter", { type: "number", placeholder: en ? "Enter the estimated number of physicians." : "Masukkan perkiraan jumlah dokter." })}
          {text("nurses", en ? "Number of Nurses" : "Jumlah Perawat", { type: "number", placeholder: en ? "Enter the estimated number of nurses." : "Masukkan perkiraan jumlah perawat." })}
          {text("patients", en ? "Average Patient Visits per Day" : "Rata-rata Kunjungan Pasien per Hari", { type: "number", placeholder: en ? "Example: 30 patients." : "Contoh: 30 pasien." })}
        </div>
      </div>}
      {step === 1 && <div className="space-y-4">
        <SectionTitle title={en ? "Current System and Operational Requirements" : "Kondisi Sistem dan Kebutuhan Operasional"} desc={en ? "Describe the current management setup, including systems in use and processes that still need improvement." : "Kenali kondisi pengelolaan saat ini, termasuk sistem yang digunakan dan proses yang masih perlu ditingkatkan."} />
        {select("currentSystemStatus", en ? "How Is the Current System Used?" : "Bagaimana Kondisi Penggunaan Sistem Saat Ini?", Object.entries(c.system).map(([value, label]) => ({ value, label })), true, en ? "Select the current system status." : "Pilih kondisi sistem saat ini.")}
        {form.currentSystemStatus === "using_clinic_system" && <div className="grid gap-4 sm:grid-cols-2">
          {text("currentSystemName", en ? "Name of Current System" : "Nama Sistem yang Digunakan", { required: true, placeholder: en ? "Enter the name of the current system." : "Masukkan nama sistem saat ini.", helper: en ? "This helps the team understand the system currently in use." : "Informasi ini membantu tim memahami sistem yang telah digunakan." })}
          {select("usageDuration", en ? "Length of Use" : "Lama Penggunaan Sistem", Object.entries(c.duration).map(([value, label]) => ({ value, label })), true, en ? "Select the length of use." : "Pilih durasi penggunaan.")}
        </div>}
        {text("systemChallenges", en ? "Challenges with the Current System" : "Kendala pada Sistem Saat Ini", { multiline: true, placeholder: en ? "Describe issues with the system currently in use." : "Jelaskan kendala saat menggunakan sistem yang ada." })}
        {form.currentSystemStatus === "using_separate_apps" && <p className="rounded-lg border border-[#CFE7F2] bg-[#F3FAFC] p-3 text-[12px] leading-relaxed text-[#526A83]">{en ? "List the applications in use and any processes that are not integrated." : "Sebutkan aplikasi yang digunakan dan proses yang belum terintegrasi."}</p>}
        {text("supportingApplications", en ? "Applications Currently Used" : "Aplikasi yang Digunakan", { placeholder: en ? "List applications used for facility operations." : "Sebutkan aplikasi yang digunakan untuk operasional fasilitas." })}
        {text("disconnectedProcesses", en ? "Processes Not Yet Integrated" : "Proses yang Belum Terintegrasi", { multiline: true, placeholder: en ? "Describe processes still managed separately." : "Jelaskan proses yang masih dikelola secara terpisah." })}
        {text("manualProcesses", en ? "Processes Still Managed Manually" : "Proses yang Masih Dikelola Manual", { multiline: true, required: form.currentSystemStatus === "manual_records", placeholder: en ? "Describe processes still managed manually." : "Jelaskan proses yang masih dikelola secara manual." })}
      </div>}
      {step === 2 && <div className="space-y-5">
        <SectionTitle title={en ? "What Is the Main Reason for Seeking or Evaluating an Information System?" : "Apa Alasan Utama Mencari atau Mengevaluasi Sistem Informasi?"} desc={en ? "Select the reason that best describes the current requirements." : "Pilih alasan yang paling menggambarkan kebutuhan saat ini."} />
        {items("reasons", en ? "Primary Reasons" : "Alasan Utama", c.reasons, en ? "Select all reasons that apply." : "Pilih alasan yang paling menggambarkan kebutuhan saat ini.")}
        {text("operationalProblems", en ? "Operational Challenges" : "Kendala Operasional", { multiline: true, placeholder: en ? "Describe the main challenges in administration or service delivery." : "Jelaskan kendala utama dalam pengelolaan administrasi atau pelayanan." })}
        {text("improvementPriorities", en ? "Processes to Improve" : "Proses yang Ingin Ditingkatkan", { multiline: true, placeholder: en ? "List the operational processes to prioritize for improvement." : "Sebutkan proses operasional yang menjadi prioritas untuk ditingkatkan." })}
        {text("integrationRequirements", en ? "Integration Requirements" : "Kebutuhan Integrasi", { multiline: true, placeholder: en ? "Describe the systems or workflows that need to connect." : "Jelaskan sistem atau alur kerja yang perlu dihubungkan." })}
        {items("modules", en ? "Features and Modules to Explore" : "Fitur dan Modul yang Ingin Dipelajari", c.modules, en ? "Select the features or modules relevant to the demonstration." : "Pilih fitur atau modul yang relevan untuk demonstrasi.")}
        {text("specialRequirements", en ? "Additional Requirements or Notes" : "Kebutuhan Khusus atau Catatan Tambahan", { multiline: true, placeholder: en ? "Add any other details relevant to the demonstration." : "Tambahkan informasi lain yang relevan untuk demonstrasi." })}
      </div>}
      {step === 3 && <div className="space-y-4">
        <SectionTitle title={en ? "Demonstration Requirements" : "Kebutuhan Demonstrasi"} desc={en ? "Select the system areas to focus on during the demonstration, then choose a delivery method." : "Pilih area sistem yang ingin menjadi fokus pembahasan dalam demonstrasi, lalu tentukan metode pelaksanaan."} />
        {select("demoMethod", en ? "Demonstration Method" : "Metode Demonstrasi", [{ value: "online", label: "Online Demo" }, { value: "onsite", label: "On-site Demo" }], true, en ? "Select a demonstration method." : "Pilih metode demonstrasi.")}
        {form.demoMethod === "online" ? <div className="space-y-2">{select("meetingPlatform", en ? "Meeting Platform" : "Platform Pertemuan", [{ value: "zoom", label: "Zoom" }, { value: "google_meet", label: "Google Meet" }, { value: "flexible", label: en ? "Flexible" : "Fleksibel" }], true, en ? "Select a platform or choose Flexible." : "Pilih platform atau pilih Fleksibel.")}<p className="text-[12px] leading-relaxed text-[#718599]">{en ? "The demonstration will take place through a virtual meeting on an agreed platform." : "Demonstrasi melalui pertemuan daring menggunakan platform yang disepakati."}</p></div> : <div className="space-y-3 rounded-xl border border-[#E3EDF2] bg-[#FAFCFD] p-4">
          <p className="text-[12px] font-bold text-[#365267]">{en ? "On-site Demonstration Location" : "Lokasi Demonstrasi On-site"} <span className="text-[#0789AE]">*</span></p>
          <p className="text-[12px] leading-relaxed text-[#718599]">{en ? "The demonstration takes place at the facility after coordination and confirmation." : "Demonstrasi secara langsung di lokasi fasilitas setelah koordinasi dan konfirmasi."}</p>
          <div className="grid gap-4 sm:grid-cols-2">{text("onsiteAddress", en ? "Demonstration Location Address" : "Alamat Lokasi Demonstrasi", { required: true, placeholder: en ? "Enter the demonstration location address." : "Masukkan alamat lokasi demonstrasi." })}{text("onsiteCity", en ? "City or Regency" : "Kota/Kabupaten", { required: true, placeholder: en ? "Enter the city or regency." : "Masukkan kota atau kabupaten." })}{text("onsiteProvince", en ? "Province" : "Provinsi", { required: true, placeholder: en ? "Enter the province." : "Masukkan provinsi." })}{text("mapsUrl", en ? "Google Maps Link" : "Tautan Google Maps", { placeholder: en ? "Enter the Google Maps location link." : "Masukkan tautan lokasi Google Maps.", helper: en ? "Optional. This helps the team identify the demonstration location." : "Tautan lokasi bersifat opsional dan membantu tim mengidentifikasi alamat demonstrasi." })}{text("locationNotes", en ? "Location Notes" : "Catatan Lokasi", { multiline: true, placeholder: en ? "Add access information or directions to the location." : "Tambahkan informasi akses atau petunjuk menuju lokasi." })}</div>
        </div>}
        <SectionTitle title={en ? "Preferred Demonstration Schedule" : "Preferensi Jadwal Demonstrasi"} desc={en ? "Share the preferred time to help coordinate the demonstration." : "Sampaikan waktu yang diharapkan untuk membantu proses koordinasi pelaksanaan demonstrasi."} />
        <label className="flex items-center gap-3 rounded-lg border border-[#E1EBF0] p-3 text-[13px]"><input type="checkbox" checked={form.noSchedule} onChange={(e) => update("noSchedule", e.target.checked)} className="h-4 w-4 accent-[#01A5D0]" data-testid="checkbox-no-schedule" />{en ? "The demonstration schedule has not been decided" : "Belum menentukan jadwal demonstrasi."}</label>
        {!form.noSchedule && <div className="grid gap-4 sm:grid-cols-2">{text("preferredDate", en ? "Preferred Date" : "Tanggal Preferensi", { type: "date", required: true, helper: en ? "Select a preferred date." : "Pilih tanggal." })}{select("preferredTime", en ? "Preferred Time (WIB)" : "Waktu Preferensi (WIB)", ["09:00-10:00", "10:00-11:00", "13:00-14:00", "14:00-15:00", "flexible"].map((x) => ({ value: x, label: x === "flexible" ? (en ? "Flexible" : "Fleksibel") : `${x.replace("-", "–").replace(":", ".").replace(":", ".")} WIB` })), true, en ? "Select a preferred time." : "Pilih waktu preferensi.", en ? "Time zone: WIB (UTC+7)." : "Zona waktu: WIB (UTC+7).")}</div>}
        <p className="rounded-lg border border-[#CFE7F2] bg-[#F3FAFC] p-4 text-[12px] leading-relaxed text-[#345367]">{t.scheduleHelper}</p>
        <aside className="rounded-lg bg-[#EAF7FA] p-4 text-[12px] leading-relaxed text-[#345367]"><p className="font-bold">{t.demoFollowUpTitle}</p><p className="mt-1">{t.demoFollowUp}</p><p className="mt-2 border-t border-[#CFE7F2] pt-2">{t.pending}</p></aside>
      </div>}
      {step === 4 && <div className="space-y-4">
        <SectionTitle title={en ? "Review the Information" : "Periksa Kembali"} desc={t.review} />
        <div className="rounded-xl border border-[#E3EDF2] bg-[#FAFCFD] px-4">
          <div className="flex items-center justify-between gap-3 border-b border-[#EAF0F4] py-2"><h3 className="text-[12px] font-bold text-[#365267]">{en ? "Facility Profile and Contact" : "Profil Fasilitas dan Penanggung Jawab"}</h3><button type="button" onClick={() => setStep(0)} className="text-[12px] font-bold text-[#087FA1]" data-testid="button-edit-profile">{en ? "Edit Information" : "Ubah Informasi"}</button></div>
          {reviewRow(en ? "Responsible Contact" : "Penanggung Jawab", `${form.name} · ${form.position || (en ? "Position not provided" : "Jabatan tidak diisi")}\n${form.email} · ${form.whatsapp}`)}
          {reviewRow(en ? "Healthcare Facility" : "Fasilitas Pelayanan Kesehatan", `${form.clinic} · ${c.clinic.find((option) => option.value === form.clinicType)?.label || form.clinicType} · ${optionLabel(c.operational, form.operationalStatus)}\n${form.address}, ${form.city}, ${form.province}\n${en ? "Locations or branches" : "Lokasi atau cabang"}: ${form.branches || "—"} · ${en ? "Physicians" : "Dokter"}: ${form.doctors || "—"} · ${en ? "Nurses" : "Perawat"}: ${form.nurses || "—"} · ${en ? "Patients per day" : "Pasien per hari"}: ${form.patients || "—"}`)}
          <div className="flex items-center justify-between gap-3 border-b border-[#EAF0F4] py-2"><h3 className="text-[12px] font-bold text-[#365267]">{en ? "Current Information System" : "Sistem Informasi Saat Ini"}</h3><button type="button" onClick={() => setStep(1)} className="text-[12px] font-bold text-[#087FA1]" data-testid="button-edit-current-system">{en ? "Edit Information" : "Ubah Informasi"}</button></div>
          {reviewRow(en ? "Current setup" : "Kondisi sistem", `${optionLabel(c.system, form.currentSystemStatus)}${form.currentSystemName ? ` · ${form.currentSystemName}` : ""}${form.usageDuration ? ` · ${form.usageDuration}` : ""}`)}
          {reviewRow(en ? "Length of Use" : "Lama Penggunaan", optionLabel(c.duration, form.usageDuration))}
          {reviewRow(en ? "Current System Challenges" : "Kendala pada Sistem Saat Ini", form.systemChallenges)}
          {reviewRow(en ? "Applications in Use" : "Aplikasi yang Digunakan", form.supportingApplications)}
          {reviewRow(en ? "Processes Not Yet Integrated" : "Proses yang Belum Terintegrasi", form.disconnectedProcesses)}
          {reviewRow(en ? "Processes Still Managed Manually" : "Proses yang Masih Dikelola Manual", form.manualProcesses)}
          <div className="flex items-center justify-between gap-3 border-b border-[#EAF0F4] py-2"><h3 className="text-[12px] font-bold text-[#365267]">{en ? "Operational Requirements" : "Kebutuhan Operasional"}</h3><button type="button" onClick={() => setStep(2)} className="text-[12px] font-bold text-[#087FA1]" data-testid="button-edit-needs">{en ? "Edit Information" : "Ubah Informasi"}</button></div>
          {reviewRow(en ? "Primary Reasons" : "Alasan Utama", choiceText(c.reasons, form.reasons))}
          {reviewRow(en ? "Operational Challenges" : "Kendala Operasional", form.operationalProblems)}
          {reviewRow(en ? "Processes to Improve" : "Proses yang Ingin Ditingkatkan", form.improvementPriorities)}
          {reviewRow(en ? "Integrations" : "Integrasi", form.integrationRequirements)}
          {reviewRow(en ? "Features and Modules" : "Fitur dan Modul", choiceText(c.modules, form.modules))}
          {reviewRow(en ? "Additional Requirements" : "Kebutuhan Tambahan", form.specialRequirements)}
          <div className="flex items-center justify-between gap-3 border-b border-[#EAF0F4] py-2"><h3 className="text-[12px] font-bold text-[#365267]">{en ? "Demonstration and Schedule" : "Demonstrasi dan Jadwal"}</h3><button type="button" onClick={() => setStep(3)} className="text-[12px] font-bold text-[#087FA1]" data-testid="button-edit-demo-preference">{en ? "Edit Information" : "Ubah Informasi"}</button></div>
          {reviewRow(en ? "Method" : "Metode", form.demoMethod === "onsite" ? "On-site Demo" : `Online Demo · ${form.meetingPlatform === "google_meet" ? "Google Meet" : form.meetingPlatform === "zoom" ? "Zoom" : (en ? "Flexible" : "Fleksibel")}`)}
          {reviewRow(en ? "Location" : "Lokasi", [form.onsiteAddress, form.onsiteCity, form.onsiteProvince, form.mapsUrl, form.locationNotes].filter(Boolean).join(" · "))}
          {reviewRow(en ? "Preferred Time (WIB)" : "Waktu Preferensi (WIB)", form.noSchedule ? (en ? "Not decided" : "Belum ditentukan") : `${form.preferredDate || "—"} · ${form.preferredTime === "flexible" ? (en ? "Flexible" : "Fleksibel") : `${form.preferredTime.replace("-", "–").replace(":", ".").replace(":", ".")} WIB`}`)}
        </div>
        <Consent form={form} update={update} error={errors.consent} locale={locale} />
      </div>}
    </>}
    {submit.isError && <p role="alert" className="mt-4 flex items-start gap-2 rounded-lg bg-[#FDECEE] px-3 py-3 text-[13px] text-[#9B2335]" data-testid="status-submit-error"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{type === "demo" ? en ? "The request could not be submitted. Review the information and try again shortly." : "Permintaan belum dapat dikirim. Periksa kembali informasi dan coba beberapa saat lagi." : en ? "We couldn’t submit your request. Check your details and try again." : "Permintaan belum terkirim. Periksa data dan coba kembali."}</p>}
    {type === "demo" ? <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EDF2F5] pt-5">{step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#D6E4EE] px-4 text-sm font-medium text-[#365267]" data-testid="button-demo-back"><ChevronLeft className="h-4 w-4" />{t.back}</button> : <span />}{step < 4 ? <button type="button" onClick={() => { if (validate(step)) setStep(step + 1); }} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#01A5D0] px-5 text-sm font-bold text-white hover:bg-[#087FA1]" data-testid="button-demo-next">{t.next}<ChevronRight className="h-4 w-4" /></button> : <button type="submit" disabled={submit.isPending} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#01A5D0] px-5 text-sm font-bold text-white disabled:opacity-60" data-testid="button-submit-lead"><Send className="h-4 w-4" />{submit.isPending ? t.loadingDemo : t.send}</button>}</div> : <button type="submit" disabled={submit.isPending} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#01A5D0] px-5 text-sm font-bold text-white transition hover:bg-[#087FA1] disabled:opacity-60" data-testid="button-submit-lead"><Send className="h-4 w-4" />{submit.isPending ? (en ? "Sending..." : "Mengirim...") : (en ? "Send message" : "Kirim pesan")}</button>}
    <p className="mt-3 flex items-center gap-2 text-[11px] text-[#72869A]"><LockKeyhole className="h-3.5 w-3.5" />{en ? "Please do not submit patient or individual health data." : "Jangan kirimkan data pasien atau informasi kesehatan individu."}</p>
  </form></LocalizedTree>;
}
function Field({ title, required, error, helper, children }: { title: string; required?: boolean; error?: string; helper?: string; children: ReactNode }) { return <div><label className={`${label} cursor-pointer`}><span>{title}{required && <span className="text-[#0789AE]"> *</span>}</span>{children}</label>{helper && <p className="mt-1 text-[11px] leading-relaxed text-[#718599]">{helper}</p>}{error && <p className="mt-1 text-[12px] text-[#B3263A]" role="alert">{error}</p>}</div>; }
function Input({ value, onChange, placeholder, type, min, multiline, testid }: { value: string; onChange: (value: string) => void; placeholder?: string; type?: string; min?: number; multiline?: boolean; testid: string }) { return multiline ? <textarea rows={4} className={field} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} data-testid={testid} /> : <input className={field} type={type || "text"} min={min} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} data-testid={testid} />; }
function SectionTitle({ title, desc, icon }: { title: string; desc: string; icon?: ReactNode }) { return <div className={icon ? "flex items-start gap-3" : ""}>{icon && <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#EAF8FB] text-[#0789AE]">{icon}</span>}<div><h3 className="text-[16px] font-bold text-[#17354F]">{title}</h3><p className="mt-1 text-[12px] leading-relaxed text-[#718599]">{desc}</p></div></div>; }
function Consent({ form, update, error, locale }: { form: FormState; update: (key: keyof FormState, value: string | boolean | string[]) => void; error?: string; locale: "id" | "en" }) { return <div className="mt-5"><p className="mb-2 text-[13px] font-bold text-[#17354F]">{locale === "en" ? "Information processing consent" : "Persetujuan pemrosesan informasi"}</p><label className="flex cursor-pointer items-start gap-3 text-[12px] leading-relaxed text-[#526A83]"><input type="checkbox" checked={form.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#01A5D0]" data-testid="checkbox-consent" /><span>{locale === "en" ? <>I agree to processing this information to handle and follow up on my request. See the <Link href="/kebijakan-privasi" className="text-[#0759A6] underline">Privacy Policy</Link>.</> : <>Saya menyetujui pemrosesan informasi ini untuk penanganan dan tindak lanjut permintaan. Lihat <Link href="/kebijakan-privasi" className="text-[#0759A6] underline">Kebijakan Privasi</Link>.</>}</span></label>{error && <p className="mt-1 text-[12px] text-[#B3263A]" role="alert">{error}</p>}<p className="mt-2 text-[11px] text-[#8293A3]">{locale === "en" ? "Consent is required to submit this request." : "Persetujuan diperlukan untuk mengirim permintaan."}</p></div>; }
