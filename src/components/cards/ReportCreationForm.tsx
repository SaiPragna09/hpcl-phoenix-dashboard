import { useState } from "react";
import type { ChangeEvent } from "react";

import { Upload, FileText, Image } from "lucide-react";

import type { Report } from "../../types/report";

type Props = {
onSubmit: (report: Report) => void;
};

function ReportCreationForm({
onSubmit,
}: Props) {
const [title, setTitle] = useState("");
const [equipment, setEquipment] =
useState("");
const [unit, setUnit] = useState("");
const [inspector, setInspector] =
useState("");
const [type, setType] = useState(
"Inspection"
);
const [date, setDate] = useState("");
const [observations, setObservations] =
useState("");
const [rootCause, setRootCause] =
useState("");
const [recommendations, setRecommendations] =
useState("");
const [files, setFiles] = useState<
string[]

> ([]);

const handleFileUpload = (
e: ChangeEvent<HTMLInputElement>
) => {
if (!e.target.files) return;


const fileNames = Array.from(
  e.target.files
).map((file) => file.name);

setFiles(fileNames);


};

const handleSubmit = () => {
if (
!title ||
!equipment ||
!unit ||
!inspector
) {
alert(
"Please fill all required fields."
);
return;
}


const report: Report = {
  id: `REP-${Date.now()}`,
  title,
  equipment,
  unit,
  inspector,
  type,
  date,
  observations,
  rootCause,
  recommendations,
  files,
  status: "Pending",
};

onSubmit(report);

// Reset Form
setTitle("");
setEquipment("");
setUnit("");
setInspector("");
setType("Inspection");
setDate("");
setObservations("");
setRootCause("");
setRecommendations("");
setFiles([]);


};

return ( <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-8">


  {/* Report Information */}
  <div className="mb-10">

    <div className="flex items-center gap-3 mb-5">

      <FileText
        size={22}
        className="text-cyan-400"
      />

      <h3 className="text-xl font-bold text-white">
        Report Information
      </h3>

    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

      <input
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        type="text"
        placeholder="Report Title"
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />

      <input
        value={equipment}
        onChange={(e) =>
          setEquipment(e.target.value)
        }
        type="text"
        placeholder="Equipment Name"
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />

      <input
        value={unit}
        onChange={(e) =>
          setUnit(e.target.value)
        }
        type="text"
        placeholder="Unit Name"
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />

      <input
        value={inspector}
        onChange={(e) =>
          setInspector(e.target.value)
        }
        type="text"
        placeholder="Inspector Name"
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />

      <select
        value={type}
        onChange={(e) =>
          setType(e.target.value)
        }
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      >
        <option>Inspection</option>
        <option>Maintenance</option>
        <option>Safety Audit</option>
        <option>Shutdown</option>
      </select>

      <input
        value={date}
        onChange={(e) =>
          setDate(e.target.value)
        }
        type="date"
        className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />

    </div>

  </div>

  {/* Findings */}
  <div className="mb-10">

    <h3 className="text-xl font-bold text-white mb-5">
      Findings & Recommendations
    </h3>

    <div className="space-y-5">

      <textarea
        rows={4}
        value={observations}
        onChange={(e) =>
          setObservations(
            e.target.value
          )
        }
        placeholder="Observations"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />

      <textarea
        rows={4}
        value={rootCause}
        onChange={(e) =>
          setRootCause(
            e.target.value
          )
        }
        placeholder="Root Cause Analysis"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />

      <textarea
        rows={4}
        value={recommendations}
        onChange={(e) =>
          setRecommendations(
            e.target.value
          )
        }
        placeholder="Corrective Actions / Recommendations"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white"
      />

    </div>

  </div>

  {/* Attachments */}
  <div className="mb-10">

    <div className="flex items-center gap-3 mb-5">

      <Image
        size={22}
        className="text-orange-400"
      />

      <h3 className="text-xl font-bold text-white">
        Attachments
      </h3>

    </div>

    <label className="border-2 border-dashed border-slate-700 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-cyan-500 transition">

      <Upload
        size={40}
        className="text-cyan-400 mb-3"
      />

      <span className="text-slate-300 font-medium">
        Upload Inspection Images
      </span>

      <input
        type="file"
        multiple
        onChange={handleFileUpload}
        className="hidden"
      />

    </label>

    {files.length > 0 && (
      <div className="mt-4 space-y-2">

        {files.map((file, index) => (
          <div
            key={index}
            className="text-sm text-cyan-300"
          >
            📎 {file}
          </div>
        ))}

      </div>
    )}

  </div>

  {/* Actions */}
  <div className="flex gap-4">

    <button
      type="button"
      className="px-6 py-3 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-semibold"
    >
      Save Draft
    </button>

    <button
      type="button"
      onClick={handleSubmit}
      className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
    >
      Generate Report
    </button>

  </div>

</div>

);
}

export default ReportCreationForm;
