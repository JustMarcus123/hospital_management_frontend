
import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  FileText,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  Upload,
  User,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { EmployeeRegister } from "@/components/services/employeeAuthService";

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const labelClass = "text-sm font-medium text-slate-700";

export interface EmployeeForm {
  fullName: string;
  // lastName: string;
  gender: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  // employeeId: string;
  department: string;
  designation: string;
  employmentType: string;
  joiningDate: string;
  reportingManager: string;
  salary: string;
  workShift: string;
  emergencyName: string;
  emergencyRelation: string;
  emergencyPhone: string;
};

const initialForm: EmployeeForm = {
  fullName: "",
  // lastName: "",
  gender: "",
  dateOfBirth: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  // employeeId: "",
  department: "",
  designation: "",
  employmentType: "Full-time",
  joiningDate: "",
  reportingManager: "",
  salary: "",
  workShift: "Morning Shift",
  emergencyName: "",
  emergencyRelation: "",
  emergencyPhone: "",
};

function SectionCard({
  icon: Icon,
  title,
  description,
  children,}: {
  icon: typeof User;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-slate-100 px-6 py-5">
        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
          <Icon size={19} />
        </div>
        <div>
          <h2 className="font-semibold text-slate-800">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
        {children}
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  name: keyof EmployeeForm;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className={labelClass}>
      {label} {required && <span className="text-red-500">*</span>}
      <input
        className={inputClass}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
  required = false,
}: {
  label: string;
  name: keyof EmployeeForm;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className={labelClass}>
      {label} {required && <span className="text-red-500">*</span>}
      <div className="relative">
        <select
          className={`${inputClass} appearance-none pr-10`}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
        >
          <option value="">Select {label.toLowerCase()}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </label>
  );
}

export default function AddEmployee() {
  const [form, setForm] = useState<EmployeeForm>(initialForm);
  const [documents, setDocuments] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false)

  // const handleChange = (
  //   e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  // ) => {
  //   const { name, value } = e.target;
  //   setForm((previous) => ({
  //     ...previous,
  //     [name]: value,
  //   }));
  // };

  const handleFiles = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setDocuments((previous) => [
        ...previous,
        ...Array.from(e.target.files ?? []),
      ]);
    }
    e.target.value = "";
  };

  async function handleSubmit (e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    // Replace this with your create employee API call.
    console.log("Employee details:", form);
    console.log("Documents:", documents);

   
   

    try {
      const data = await EmployeeRegister(form)

      if(data){
        setSuccess(true)
      }

    } catch (error) {
      
    }finally{
       setIsSubmitting(false);
    }



  };

  const removeDocument = (index: number) => {
    setDocuments((previous) => previous.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      {
        success &&(
          <div style={{ padding: "12px", backgroundColor: "#d4edda", color: "#155724", borderRadius: "4px", marginBottom: "16px" }}>
          Successfully Registered
        </div>
        )
      }
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <Link to="/employees" className="hover:text-blue-600">
              Employees
            </Link>
            <span>/</span>
            <span className="text-slate-700">Add Employee</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Add New Employee
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create an employee profile and assign their department and role.
          </p>
        </div>

        <Link
          to="/employees/list"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <ArrowLeft size={16} />
          Back to Employees
        </Link>
      </div>

      {/* Progress */}
      <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2.5 text-white">
              <User size={20} />
            </div>
            <div>
              <p className="font-semibold text-slate-800">
                Employee Registration
              </p>
              <p className="mt-0.5 text-sm text-slate-500">
                Complete all required information to create the profile.
              </p>
            </div>
          </div>
          <span className="hidden rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 sm:inline-flex">
            New employee
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal information */}
        <SectionCard
          icon={User}
          title="Personal Information"
          description="Basic information and identity details of the employee."
        >
          <Field
            label="First Name"
            name="fullName"
            value={form.fullName}
            onChange={((e)=> setForm({...form, fullName:e.target.value}))}
            placeholder="Enter first name"
            required
          />
          {/* <Field
            label="Last Name"
            name="lastName"
            value={form.lastName}
            onChange={((e)=>
              setForm({
                ...form, lastName: e.target.value
              })
            )}
            placeholder="Enter last name"
            required
          /> */}
          <SelectField
            label="Gender"
            name="gender"
            value={form.gender}
           onChange={((e)=>
              setForm({
                ...form, gender: e.target.value
              })
            )}
            options={["Male", "Female", "Other", "Prefer not to say"]}
            required
          />
          <Field
            label="Date of Birth"
            name="dateOfBirth"
            value={form.dateOfBirth}
            onChange={((e)=>
              setForm({
                ...form, dateOfBirth: e.target.value
              })
            )}
            type="date"
          />
        </SectionCard>

        {/* Contact */}
        <SectionCard
          icon={MapPin}
          title="Contact Information"
          description="Contact details and residential address."
        >
          <Field
            label="Email Address"
            name="email"
            value={form.email}
            onChange={((e)=>
              setForm({
                ...form, email: e.target.value
              })
            )}
            placeholder="employee@hospital.com"
            type="email"
            required
          />
          <Field
            label="Phone Number"
            name="phone"
            value={form.phone}
            onChange={((e)=>
              setForm({
                ...form, phone: e.target.value
              })
            )}
            placeholder="+91 98765 43210"
            type="tel"
            required
          />
          <label className={`${labelClass} md:col-span-2`}>
            Residential Address
            <textarea
              className={`${inputClass} min-h-24 resize-y`}
              name="address"
              value={form.address}
             onChange={((e)=>
              setForm({
                ...form, address: e.target.value
              })
            )}
              placeholder="Enter complete residential address"
            />
          </label>
          <Field
            label="City"
            name="city"
            value={form.city}
            onChange={((e)=>
              setForm({
                ...form, city: e.target.value
              })
            )}
            placeholder="Enter city"
          />
        </SectionCard>

        {/* Employment */}
        <SectionCard
          icon={BriefcaseBusiness}
          title="Employment Details"
          description="Assign the employee to a department and define their role."
        >
          {/* <Field
            label="Employee ID"
            name="employeeId"
            value={form.employeeId}
            onChange={((e)=>
              setForm({
                ...form, lastName: e.target.value
              })
            )}
            placeholder="e.g. EMP-0250"
            required
          /> */}
          <SelectField
            label="Department"
            name="department"
            value={form.department}
            onChange={((e)=>
              setForm({
                ...form, department: e.target.value
              })
            )}
            options={[
              "Cardiology",
              "Neurology",
              "Emergency",
              "Administration",
              "Human Resources",
              "Pharmacy",
              "Laboratory",
              "Radiology",
              "Nursing",
              "Accounts",
            ]}
            required
          />
          <Field
            label="Designation"
            name="designation"
            value={form.designation}
            onChange={((e)=>
              setForm({
                ...form, designation: e.target.value
              })
            )}
            placeholder="e.g. Senior Nurse"
            required
          />
          <SelectField
            label="Employment Type"
            name="employmentType"
            value={form.employmentType}
           onChange={((e)=>
              setForm({
                ...form, employmentType: e.target.value
              })
            )}
            options={["Full-time", "Part-time", "Contract", "Temporary"]}
          />
          <Field
            label="Joining Date"
            name="joiningDate"
            value={form.joiningDate}
            onChange={((e)=>
              setForm({
                ...form, joiningDate: e.target.value
              })
            )}
            type="date"
            required
          />
          <SelectField
            label="Reporting Manager"
            name="reportingManager"
            value={form.reportingManager}
            onChange={((e)=>
              setForm({
                ...form, reportingManager: e.target.value
              })
            )}
            options={[
              "Dr. Sarah Johnson",
              "Dr. Michael Chen",
              "Robert Williams",
              "Emily Davis",
            ]}
          />
          <Field
            label="Monthly Salary (₹)"
            name="salary"
            value={form.salary}
            onChange={((e)=>
              setForm({
                ...form, salary: e.target.value
              })
            )}
            placeholder="e.g. 45000"
            type="number"
          />
          <SelectField
            label="Assigned Shift"
            name="workShift"
            value={form.workShift}
            onChange={((e)=>
              setForm({
                ...form, workShift: e.target.value
              })
            )}
            options={[
              "Morning Shift",
              "Evening Shift",
              "Night Shift",
              "Rotational Shift",
            ]}
          />
        </SectionCard>

        {/* Emergency contact */}
        <SectionCard
          icon={ShieldCheck}
          title="Emergency Contact"
          description="A person to contact in case of an emergency."
        >
          <Field
            label="Contact Person Name"
            name="emergencyName"
            value={form.emergencyName}
            onChange={((e)=>
              setForm({
                ...form, emergencyName: e.target.value
              })
            )}
            placeholder="Enter full name"
          />
          <Field
            label="Relationship"
            name="emergencyRelation"
            value={form.emergencyRelation}
            onChange={((e)=>
              setForm({
                ...form, emergencyRelation: e.target.value
              })
            )}
            placeholder="e.g. Spouse, Parent"
          />
          <Field
            label="Emergency Phone"
            name="emergencyPhone"
            value={form.emergencyPhone}
           onChange={((e)=>
              setForm({
                ...form, emergencyPhone: e.target.value
              })
            )}
            placeholder="+91 98765 43210"
            type="tel"
          />
        </SectionCard>

        {/* Documents */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-start gap-3 border-b border-slate-100 px-6 py-5">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <FileText size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800">
                Documents & Attachments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Upload identity documents, certificates, and other records.
              </p>
            </div>
          </div>

          <div className="p-6">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-10 text-center transition hover:border-blue-400 hover:bg-blue-50/40">
              <div className="rounded-full bg-white p-3 text-blue-600 shadow-sm">
                <Upload size={22} />
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-700">
                Click to upload or drag files here
              </p>
              <p className="mt-1 text-xs text-slate-400">
                PDF, JPG or PNG files
              </p>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                onChange={handleFiles}
              />
            </label>

            {documents.length > 0 && (
              <div className="mt-4 space-y-2">
                {documents.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                        <FileText size={17} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-700">
                          {file.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeDocument(index)}
                      className="text-sm font-medium text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer actions */}
        <div className="flex flex-col-reverse justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setDocuments([]);
            }}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Reset Form
          </button>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/employees/list"
              className="rounded-xl border border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:opacity-60"
            >
              <Save size={17} />
              {isSubmitting ? "Saving..." : "Create Employee"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
