import { Field } from "../../components/FormControls";
import FileUpload from "../../components/FileUpload";

export default function StepUploads({ form, update }) {
  return (
    <div className="pv-fieldset">
      <Field
        label="Upload any supporting documents"
        optional
        help="Appraisal, insurance inspection, repair estimates, photos, closing statement, etc."
      >
        <FileUpload files={form.files} onChange={(files) => update({ files })} />
      </Field>
    </div>
  );
}
