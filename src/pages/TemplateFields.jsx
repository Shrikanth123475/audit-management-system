import { useParams } from "react-router-dom";

function TemplateFields() {

  const { templateId } = useParams();

  return (

    <div style={{ padding: "30px" }}>

      <h1>
        Template Fields
      </h1>

      <p>
        Template ID: {templateId}
      </p>

      <p>
        Dynamic Field Management
      </p>

    </div>

  );

}

export default TemplateFields;