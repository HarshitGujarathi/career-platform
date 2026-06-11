import { motion } from "framer-motion";

const stats = [
  {
    value:"500+",
    label:"Resumes Optimized"
  },
  {
    value:"300+",
    label:"Interview Calls"
  },
  {
    value:"200+",
    label:"Placements"
  },
  {
    value:"98%",
    label:"Client Satisfaction"
  }
];

export default function Stats(){
  return(
    <section className="stats-section">

      {stats.map((item,index)=>(
        <motion.div
          key={index}
          initial={{
            opacity:0,
            y:50
          }}
          whileInView={{
            opacity:1,
            y:0
          }}
          className="stat-card"
        >
          <h2>{item.value}</h2>
          <p>{item.label}</p>
        </motion.div>
      ))}

    </section>
  )
}