import { useState, useRef, useEffect } from 'react';
import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Eye,
  ArrowRight,
  ArrowLeft,
  Plus,
  Trash2,
  Sparkles,
  Loader2,
  CheckCircle2,
  Camera,
  X,
} from 'lucide-react';
import { ResumeData, ResumeStep, ResumeTemplate, Experience, Education } from '../types';
import {
  generateSummary,
  generateAchievements,
  generateExperienceDescription,
  simulateAITyping,
} from '../utils/aiGenerator';
import {
  educationLevels,
  gradingSystems,
  fieldSuggestions,
  pakistaniUniversities,
  internationalUniversities,
  pakistaniCities,
  internationalCities,
} from '../utils/educationData';
import { withSampleData, loadJSON, saveJSON, normalizeResume, RESUME_STORAGE_KEY } from '../utils/sampleData';
import { trackEvent } from '../utils/analytics';
import ResumePreview from './ResumePreview';

const steps: { key: ResumeStep; label: string; icon: React.ReactNode }[] = [
  { key: 'personal', label: 'Personal', icon: <User className="h-4 w-4" /> },
  { key: 'experience', label: 'Experience', icon: <Briefcase className="h-4 w-4" /> },
  { key: 'education', label: 'Education', icon: <GraduationCap className="h-4 w-4" /> },
  { key: 'skills', label: 'Skills', icon: <Wrench className="h-4 w-4" /> },
  { key: 'preview', label: 'Preview', icon: <Eye className="h-4 w-4" /> },
];

export default function ResumeBuilder() {
  const [currentStep, setCurrentStep] = useState<ResumeStep>('personal');
  // Restore any previously saved form data so a refresh doesn't lose progress
  const [resumeData, setResumeData] = useState<ResumeData>(() =>
    normalizeResume(loadJSON<Partial<ResumeData>>(RESUME_STORAGE_KEY, {}))
  );
  const [aiLoading, setAiLoading] = useState<string | null>(null);

  // Persist to localStorage on every change
  useEffect(() => {
    saveJSON(RESUME_STORAGE_KEY, resumeData);
  }, [resumeData]);

  const currentStepIndex = steps.findIndex((s) => s.key === currentStep);

  const goNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStep(steps[currentStepIndex + 1].key);
    }
  };

  const goBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(steps[currentStepIndex - 1].key);
    }
  };

  const updatePersonalInfo = (field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const setTemplate = (template: ResumeTemplate) => {
    setResumeData((prev) => ({ ...prev, template }));
    trackEvent('template_selected', { template });
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      achievements: [],
    };
    setResumeData((prev) => ({
      ...prev,
      experiences: [...prev.experiences, newExp],
    }));
  };

  const updateExperience = (id: string, field: string, value: any) => {
    setResumeData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      level: '',
      gradingSystem: '',
      gradeValue: '',
    };
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));
  };

  const updateEducation = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  const handleAIGenerateSummary = async () => {
    setAiLoading('summary');
    const fullText = generateSummary(resumeData.personalInfo.title);
    await simulateAITyping(fullText, (partial) => {
      updatePersonalInfo('summary', partial);
    });
    setAiLoading(null);
  };

  const handleAIGenerateDescription = async (exp: Experience) => {
    setAiLoading(`desc-${exp.id}`);
    const fullText = generateExperienceDescription(exp);
    await simulateAITyping(fullText, (partial) => {
      updateExperience(exp.id, 'description', partial);
    });
    setAiLoading(null);
  };

  const handleAIGenerateAchievements = async (exp: Experience) => {
    setAiLoading(`ach-${exp.id}`);
    const achievements = generateAchievements(exp.position, exp.company);
    await new Promise((r) => setTimeout(r, 800));
    updateExperience(exp.id, 'achievements', achievements);
    setAiLoading(null);
  };

  // Live preview: the user's own data, with sample data filling any empty field
  const previewData = withSampleData(resumeData);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Step indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.key} className="flex items-center">
                <button
                  onClick={() => setCurrentStep(step.key)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                    index === currentStepIndex
                      ? 'bg-primary-600/20 text-primary-300 ring-1 ring-primary-500/30'
                      : index < currentStepIndex
                      ? 'text-accent-400'
                      : 'text-slate-500'
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                      index === currentStepIndex
                        ? 'bg-primary-600 text-white'
                        : index < currentStepIndex
                        ? 'bg-accent-500/20 text-accent-400'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    {index < currentStepIndex ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className="hidden sm:inline">{step.label}</span>
                </button>
                {index < steps.length - 1 && (
                  <div
                    className={`mx-1 hidden h-px w-8 sm:block lg:w-16 ${
                      index < currentStepIndex ? 'bg-accent-500/40' : 'bg-slate-800'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form column + live preview */}
        <div
          className={
            currentStep === 'preview'
              ? ''
              : 'grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_440px]'
          }
        >
          <div className="min-w-0">
            {/* Step content */}
            <div className="animate-fade-in">
              {currentStep === 'personal' && (
                <PersonalInfoStep
                  data={resumeData.personalInfo}
                  onUpdate={updatePersonalInfo}
                  onGenerateSummary={handleAIGenerateSummary}
                  aiLoading={aiLoading}
                />
              )}
              {currentStep === 'experience' && (
                <ExperienceStep
                  experiences={resumeData.experiences}
                  onAdd={addExperience}
                  onUpdate={updateExperience}
                  onRemove={removeExperience}
                  onGenerateDescription={handleAIGenerateDescription}
                  onGenerateAchievements={handleAIGenerateAchievements}
                  aiLoading={aiLoading}
                />
              )}
              {currentStep === 'education' && (
                <EducationStep
                  education={resumeData.education}
                  onAdd={addEducation}
                  onUpdate={updateEducation}
                  onRemove={removeEducation}
                />
              )}
              {currentStep === 'skills' && (
                <SkillsStep
                  skills={resumeData.skills}
                  certifications={resumeData.certifications}
                  languages={resumeData.languages}
                  onUpdateSkills={(skills) =>
                    setResumeData((prev) => ({ ...prev, skills }))
                  }
                  onUpdateCertifications={(certifications) =>
                    setResumeData((prev) => ({ ...prev, certifications }))
                  }
                  onUpdateLanguages={(languages) =>
                    setResumeData((prev) => ({ ...prev, languages }))
                  }
                />
              )}
              {currentStep === 'preview' && (
                <ResumePreview
                  data={resumeData}
                  template={resumeData.template}
                  onTemplateChange={setTemplate}
                />
              )}
            </div>

            {/* Mobile: the live side preview is desktop-only, so point to step 5 */}
            {currentStep !== 'preview' && (
              <p className="mt-5 text-center text-xs text-slate-500 lg:hidden">
                Your CV updates live on desktop — on mobile open step{' '}
                <button
                  onClick={() => setCurrentStep('preview')}
                  className="font-semibold text-primary-400 underline underline-offset-2"
                >
                  5 · Preview
                </button>{' '}
                to see it.
              </p>
            )}

            {/* Navigation buttons */}
            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={goBack}
                disabled={currentStepIndex === 0}
                className="flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-slate-400 transition-all hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              {currentStepIndex < steps.length - 1 && (
                <button
                  onClick={goNext}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/20 transition-all hover:scale-105"
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Live resume preview — sample data until the user types their own */}
          {currentStep !== 'preview' && (
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="flex items-center gap-1.5 text-sm font-semibold text-slate-300">
                    <Eye className="h-4 w-4 text-primary-400" />
                    Live preview
                  </h2>
                  <span className="text-[11px] text-slate-500">
                    Sample data until you type
                  </span>
                </div>
                <div className="max-h-[calc(100vh-9rem)] overflow-y-auto rounded-2xl border border-slate-700 shadow-2xl">
                  <ResumePreview
                    data={previewData}
                    template={resumeData.template}
                    onTemplateChange={setTemplate}
                    compact
                  />
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

/* ========================= Step Components ========================= */

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/30"
      />
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  aiButton,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rows?: number;
  aiButton?: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-sm font-medium text-slate-300">{label}</label>
        {aiButton}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/30"
      />
    </div>
  );
}

function AIButton({
  onClick,
  loading,
  label = 'AI Generate',
}: {
  onClick: () => void;
  loading: boolean;
  label?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-primary-600/80 to-purple-600/80 px-3 py-1 text-xs font-medium text-white transition-all hover:from-primary-600 hover:to-purple-600 disabled:opacity-50"
    >
      {loading ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : (
        <Sparkles className="h-3 w-3" />
      )}
      {label}
    </button>
  );
}

/* ======================= Photo Upload ======================= */

function PhotoUpload({
  photo,
  onUpdate,
}: {
  photo: string;
  onUpdate: (field: string, value: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be less than 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      onUpdate('photo', result);
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    onUpdate('photo', '');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <label className="mb-1 block text-sm font-medium text-slate-300">
        Profile Photo
      </label>
      <div className="relative">
        {photo ? (
          <div className="group relative">
            <img
              src={photo}
              alt="Profile"
              className="h-28 w-28 rounded-full border-4 border-slate-700 object-cover shadow-lg shadow-primary-500/10 transition-all group-hover:border-primary-500/50"
            />
            <button
              onClick={removePhoto}
              className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white shadow-md transition-transform hover:scale-110"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-dashed border-slate-600 bg-slate-800/50 text-slate-400 transition-all hover:border-primary-500/50 hover:bg-slate-800 hover:text-primary-400"
          >
            <Camera className="mb-1 h-6 w-6" />
            <span className="text-[10px] font-medium">Add Photo</span>
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
      {photo && (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="text-xs font-medium text-primary-400 hover:text-primary-300"
        >
          Change photo
        </button>
      )}
      {!photo && (
        <p className="text-center text-[11px] text-slate-500">
          JPG, PNG up to 5MB
        </p>
      )}
    </div>
  );
}

/* ======================= Steps ======================= */

function PersonalInfoStep({
  data,
  onUpdate,
  onGenerateSummary,
  aiLoading,
}: {
  data: ResumeData['personalInfo'];
  onUpdate: (field: string, value: string) => void;
  onGenerateSummary: () => void;
  aiLoading: string | null;
}) {
  // Filter city suggestions based on current input
  const allCities = [...pakistaniCities, ...internationalCities];
  const citySuggestions = data.location.trim()
    ? allCities.filter((c) =>
        c.toLowerCase().includes(data.location.toLowerCase())
      ).slice(0, 8)
    : pakistaniCities.slice(0, 6);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
      <SectionTitle
        title="Personal Information"
        subtitle="Let's start with your basic details and a profile photo"
      />

      {/* Photo Upload */}
      <div className="mb-6 flex justify-center">
        <PhotoUpload photo={data.photo} onUpdate={onUpdate} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <InputField
          label="Full Name"
          value={data.fullName}
          onChange={(v) => onUpdate('fullName', v)}
          placeholder="Ali Khan"
        />
        <InputField
          label="Professional Title"
          value={data.title}
          onChange={(v) => onUpdate('title', v)}
          placeholder="Software Engineer"
        />
        <InputField
          label="Email"
          value={data.email}
          onChange={(v) => onUpdate('email', v)}
          placeholder="ali.khan@example.com"
          type="email"
        />

        {/* Phone with format hint */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            Phone
          </label>
          <input
            value={data.phone}
            onChange={(e) => onUpdate('phone', e.target.value)}
            placeholder="+92 300 1234567"
            className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/30"
          />
          <p className="mt-1 text-[11px] text-slate-500">
            Format: +92 3XX XXXXXXX (Pakistan) or +1 XXX XXXXXXX (International)
          </p>
        </div>

        {/* Location with city suggestions */}
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            Location
          </label>
          <input
            value={data.location}
            onChange={(e) => onUpdate('location', e.target.value)}
            placeholder="Karachi, Pakistan"
            className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/30"
          />
          {citySuggestions.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {citySuggestions.map((city) => (
                <button
                  key={city}
                  onClick={() => onUpdate('location', city)}
                  className={`rounded-full border px-2.5 py-0.5 text-xs transition-colors ${
                    data.location === city
                      ? 'border-primary-500 bg-primary-600/20 text-primary-300'
                      : 'border-slate-700 text-slate-400 hover:border-primary-500/50 hover:text-primary-300'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>

        <InputField
          label="LinkedIn URL"
          value={data.linkedin}
          onChange={(v) => onUpdate('linkedin', v)}
          placeholder="linkedin.com/in/ali-khan"
        />
        <InputField
          label="Website / Portfolio (optional)"
          value={data.website}
          onChange={(v) => onUpdate('website', v)}
          placeholder="alikhan.dev"
        />
        <div className="sm:col-span-2">
          <TextareaField
            label="Professional Summary"
            value={data.summary}
            onChange={(v) => onUpdate('summary', v)}
            placeholder="A brief summary of your professional background and career objectives..."
            rows={4}
            aiButton={
              <AIButton
                onClick={onGenerateSummary}
                loading={aiLoading === 'summary'}
                label="AI Generate Summary"
              />
            }
          />
        </div>
      </div>
    </div>
  );
}

function ExperienceStep({
  experiences,
  onAdd,
  onUpdate,
  onRemove,
  onGenerateDescription,
  onGenerateAchievements,
  aiLoading,
}: {
  experiences: Experience[];
  onAdd: () => void;
  onUpdate: (id: string, field: string, value: any) => void;
  onRemove: (id: string) => void;
  onGenerateDescription: (exp: Experience) => void;
  onGenerateAchievements: (exp: Experience) => void;
  aiLoading: string | null;
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <SectionTitle
            title="Work Experience"
            subtitle="Add your professional experience"
          />
          <button
            onClick={onAdd}
            className="flex items-center gap-2 rounded-lg bg-primary-600/20 px-4 py-2 text-sm font-medium text-primary-300 transition-all hover:bg-primary-600/30"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </div>

        {experiences.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-700 py-12 text-center">
            <Briefcase className="mx-auto mb-3 h-10 w-10 text-slate-600" />
            <p className="text-sm text-slate-500">No experience added yet</p>
            <button
              onClick={onAdd}
              className="mt-3 text-sm font-medium text-primary-400 hover:text-primary-300"
            >
              + Add your first experience
            </button>
          </div>
        )}

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              className="animate-fade-in rounded-xl border border-slate-700/50 bg-slate-800/30 p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-300">
                  Experience #{idx + 1}
                </h3>
                <button
                  onClick={() => onRemove(exp.id)}
                  className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <InputField
                  label="Company"
                  value={exp.company}
                  onChange={(v) => onUpdate(exp.id, 'company', v)}
                  placeholder="Google"
                />
                <InputField
                  label="Position"
                  value={exp.position}
                  onChange={(v) => onUpdate(exp.id, 'position', v)}
                  placeholder="Senior Developer"
                />
                <InputField
                  label="Start Date"
                  value={exp.startDate}
                  onChange={(v) => onUpdate(exp.id, 'startDate', v)}
                  placeholder="Jan 2020"
                />
                <div>
                  <InputField
                    label="End Date"
                    value={exp.current ? 'Present' : exp.endDate}
                    onChange={(v) => onUpdate(exp.id, 'endDate', v)}
                    placeholder="Dec 2023"
                  />
                  <label className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) =>
                        onUpdate(exp.id, 'current', e.target.checked)
                      }
                      className="rounded border-slate-600 bg-slate-800"
                    />
                    Currently working here
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <TextareaField
                    label="Description"
                    value={exp.description}
                    onChange={(v) => onUpdate(exp.id, 'description', v)}
                    placeholder="Describe your role and responsibilities..."
                    rows={3}
                    aiButton={
                      <AIButton
                        onClick={() => onGenerateDescription(exp)}
                        loading={aiLoading === `desc-${exp.id}`}
                        label="AI Write"
                      />
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-300">
                      Key Achievements
                    </label>
                    <AIButton
                      onClick={() => onGenerateAchievements(exp)}
                      loading={aiLoading === `ach-${exp.id}`}
                      label="AI Generate"
                    />
                  </div>
                  {exp.achievements.length > 0 ? (
                    <ul className="space-y-2">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-400" />
                          <input
                            value={ach}
                            onChange={(e) => {
                              const newAch = [...exp.achievements];
                              newAch[i] = e.target.value;
                              onUpdate(exp.id, 'achievements', newAch);
                            }}
                            className="w-full rounded border border-slate-700/50 bg-transparent px-2 py-1 text-sm text-slate-300 focus:border-primary-500 focus:outline-none"
                          />
                          <button
                            onClick={() => {
                              const newAch = exp.achievements.filter((_, idx) => idx !== i);
                              onUpdate(exp.id, 'achievements', newAch);
                            }}
                            className="flex-shrink-0 text-slate-600 hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Click "AI Generate" to create achievements, or add them manually.
                    </p>
                  )}
                  <button
                    onClick={() =>
                      onUpdate(exp.id, 'achievements', [...exp.achievements, ''])
                    }
                    className="mt-2 text-xs text-primary-400 hover:text-primary-300"
                  >
                    + Add achievement
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string; sublabel?: string }[];
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-sm text-white transition-colors focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500/30"
      >
        <option value="">{placeholder || 'Select...'}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.sublabel ? `${opt.label} — ${opt.sublabel}` : opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function EducationStep({
  education,
  onAdd,
  onUpdate,
  onRemove,
}: {
  education: Education[];
  onAdd: () => void;
  onUpdate: (id: string, field: string, value: string) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <SectionTitle
          title="Education"
          subtitle="Add your educational background — supports Pakistani & international grading systems"
        />
        <button
          onClick={onAdd}
          className="flex items-center gap-2 rounded-lg bg-primary-600/20 px-4 py-2 text-sm font-medium text-primary-300 transition-all hover:bg-primary-600/30"
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>

      {education.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-700 py-12 text-center">
          <GraduationCap className="mx-auto mb-3 h-10 w-10 text-slate-600" />
          <p className="text-sm text-slate-500">No education added yet</p>
          <button
            onClick={onAdd}
            className="mt-3 text-sm font-medium text-primary-400 hover:text-primary-300"
          >
            + Add your education
          </button>
        </div>
      )}

      <div className="space-y-6">
        {education.map((edu, idx) => {
          const selectedLevel = educationLevels.find((l) => l.id === edu.level);
          const degreeOptions = selectedLevel
            ? selectedLevel.degrees
            : [];
          const selectedGrading = gradingSystems.find(
            (g) => g.id === edu.gradingSystem
          );

          return (
            <div
              key={edu.id}
              className="animate-fade-in rounded-xl border border-slate-700/50 bg-slate-800/30 p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-300">
                  Education #{idx + 1}
                </h3>
                <button
                  onClick={() => onRemove(edu.id)}
                  className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Education Level */}
                <SelectField
                  label="Education Level"
                  value={edu.level}
                  onChange={(v) => onUpdate(edu.id, 'level', v)}
                  options={educationLevels.map((l) => ({
                    value: l.id,
                    label: l.label,
                    sublabel: l.sublabel,
                  }))}
                  placeholder="Select level..."
                />

                {/* Institution */}
                <div>
                  <InputField
                    label="Institution"
                    value={edu.institution}
                    onChange={(v) => onUpdate(edu.id, 'institution', v)}
                    placeholder="University of the Punjab"
                  />
                  {!edu.institution && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {[...pakistaniUniversities.slice(0, 3), ...internationalUniversities.slice(0, 2)].map((u) => (
                        <button
                          key={u}
                          onClick={() => onUpdate(edu.id, 'institution', u)}
                          className="rounded-full border border-slate-700 px-2 py-0.5 text-[10px] text-slate-400 transition-colors hover:border-primary-500/50 hover:text-primary-300"
                        >
                          {u.split(',')[0]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Degree — dynamic based on level */}
                {degreeOptions.length > 0 ? (
                  <SelectField
                    label="Degree"
                    value={edu.degree}
                    onChange={(v) => onUpdate(edu.id, 'degree', v)}
                    options={degreeOptions.map((d) => ({ value: d, label: d }))}
                    placeholder="Select degree..."
                  />
                ) : (
                  <InputField
                    label="Degree"
                    value={edu.degree}
                    onChange={(v) => onUpdate(edu.id, 'degree', v)}
                    placeholder="e.g., Bachelor of Science"
                  />
                )}

                {/* Field of Study */}
                <div>
                  <InputField
                    label="Field of Study"
                    value={edu.field}
                    onChange={(v) => onUpdate(edu.id, 'field', v)}
                    placeholder="Computer Science"
                  />
                  {!edu.field && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {fieldSuggestions.slice(0, 5).map((f) => (
                        <button
                          key={f}
                          onClick={() => onUpdate(edu.id, 'field', f)}
                          className="rounded-full border border-slate-700 px-2 py-0.5 text-[10px] text-slate-400 transition-colors hover:border-primary-500/50 hover:text-primary-300"
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Grading System */}
                <SelectField
                  label="Grading System"
                  value={edu.gradingSystem}
                  onChange={(v) => {
                    onUpdate(edu.id, 'gradingSystem', v);
                    // Reset grade when switching systems
                    onUpdate(edu.id, 'gradeValue', '');
                  }}
                  options={gradingSystems.map((g) => ({
                    value: g.id,
                    label: g.label,
                  }))}
                  placeholder="Select grading system..."
                />

                {/* Grade value — dynamic input based on grading system */}
                {selectedGrading ? (
                  selectedGrading.inputType === 'select' ? (
                    <SelectField
                      label={selectedGrading.label}
                      value={edu.gradeValue}
                      onChange={(v) => onUpdate(edu.id, 'gradeValue', v)}
                      options={(selectedGrading.options || []).map((o) => ({
                        value: o,
                        label: o,
                      }))}
                      placeholder={selectedGrading.placeholder}
                    />
                  ) : (
                    <InputField
                      label={selectedGrading.label}
                      value={edu.gradeValue}
                      onChange={(v) => onUpdate(edu.id, 'gradeValue', v)}
                      placeholder={selectedGrading.placeholder}
                    />
                  )
                ) : (
                  <InputField
                    label="Grade / Score"
                    value={edu.gradeValue}
                    onChange={(v) => onUpdate(edu.id, 'gradeValue', v)}
                    placeholder="Select grading system first"
                  />
                )}

                {/* Dates */}
                <InputField
                  label="Start Date"
                  value={edu.startDate}
                  onChange={(v) => onUpdate(edu.id, 'startDate', v)}
                  placeholder="Sep 2016"
                />
                <InputField
                  label="End Date"
                  value={edu.endDate}
                  onChange={(v) => onUpdate(edu.id, 'endDate', v)}
                  placeholder="Jun 2020"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TagInput({
  label,
  tags,
  onUpdate,
  placeholder,
  suggestions,
}: {
  label: string;
  tags: string[];
  onUpdate: (tags: string[]) => void;
  placeholder: string;
  suggestions?: string[];
}) {
  const [input, setInput] = useState('');

  const addTag = (tag: string) => {
    const trimmed = tag.trim();
    if (trimmed && !tags.includes(trimmed)) {
      onUpdate([...tags, trimmed]);
    }
    setInput('');
  };

  const removeTag = (index: number) => {
    onUpdate(tags.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
        <div className="mb-2 flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="flex items-center gap-1.5 rounded-full bg-primary-600/20 px-3 py-1 text-xs font-medium text-primary-300"
            >
              {tag}
              <button
                onClick={() => removeTag(i)}
                className="hover:text-red-400"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              addTag(input);
            }
          }}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
        />
      </div>
      {suggestions && suggestions.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {suggestions
            .filter((s) => !tags.includes(s))
            .slice(0, 10)
            .map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => addTag(suggestion)}
                className="rounded-full border border-slate-700 px-2.5 py-0.5 text-xs text-slate-400 transition-colors hover:border-primary-500/50 hover:text-primary-300"
              >
                + {suggestion}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}

function SkillsStep({
  skills,
  certifications,
  languages,
  onUpdateSkills,
  onUpdateCertifications,
  onUpdateLanguages,
}: {
  skills: string[];
  certifications: string[];
  languages: string[];
  onUpdateSkills: (skills: string[]) => void;
  onUpdateCertifications: (certs: string[]) => void;
  onUpdateLanguages: (langs: string[]) => void;
}) {
  const skillSuggestions = [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java',
    'SQL', 'AWS', 'Docker', 'Git', 'Agile', 'Machine Learning',
    'Data Analysis', 'Project Management', 'Communication', 'Leadership',
    'Problem Solving', 'Critical Thinking', 'Teamwork', 'Time Management',
  ];

  const langSuggestions = [
    'English', 'Spanish', 'French', 'German', 'Mandarin', 'Japanese',
    'Korean', 'Portuguese', 'Arabic', 'Hindi', 'Italian', 'Russian',
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
      <SectionTitle
        title="Skills & More"
        subtitle="Add your skills, certifications, and languages"
      />
      <div className="space-y-6">
        <TagInput
          label="Skills"
          tags={skills}
          onUpdate={onUpdateSkills}
          placeholder="Type a skill and press Enter..."
          suggestions={skillSuggestions}
        />
        <TagInput
          label="Certifications"
          tags={certifications}
          onUpdate={onUpdateCertifications}
          placeholder="e.g., AWS Certified Solutions Architect"
        />
        <TagInput
          label="Languages"
          tags={languages}
          onUpdate={onUpdateLanguages}
          placeholder="e.g., English (Native)"
          suggestions={langSuggestions}
        />
      </div>
    </div>
  );
}
