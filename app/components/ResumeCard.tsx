import { Link } from "react-router"

const ResumeCard = ({resume}: {resume: Resume}) => {
  return (
    <div>
      <Link to={`/resumes/${resume.id}`} className="resume-card animate-in fade-in uration-1000">
      
      </Link>
    </div>
  )
}

export default ResumeCard
