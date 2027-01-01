import './Skills.css'; const Skills = () => { const skillCategories = [
    { title: 'AI & Computer Vision', skills: ['Machine Learning', 'Deep Learning', 'PyTorch', 'YOLOv8', 'OpenCV', 'EasyOCR', 'CVAT', 'Object Detection', 'OCR'] },
    { title: 'NLP & Data Science', skills: ['RAG', 'LLMs', 'Knowledge Graphs', 'Vector Embeddings', 'Pandas', 'NumPy', 'Jupyter Notebook'] },
    { title: 'Programming & Development', skills: ['Python', 'Java', 'JavaScript', 'SQL', 'React', 'TypeScript', 'Flask', 'Streamlit', 'HTML', 'CSS', 'Git', 'Docker', 'Jenkins'] },
    { title: 'Design Tools', skills: ['WordPress', 'Adobe XD', 'Adobe Photoshop', 'Adobe Illustrator'] },
    { title: 'Languages', skills: ['Sinhala', 'English', 'Tamil'] }
  ]; return ( <section id="skills" className="skills section"> <div className="container"> <h2 className="section-title">Skills</h2> <div className="skills-grid"> {skillCategories.map((category, index) => ( <div key={index} className="skill-category"> <h3 className="skill-category-title">{category.title}</h3> <div className="skill-items"> {category.skills.map((skill, skillIndex) => ( <span key={skillIndex} className="skill-item">{skill}</span> ))} </div> </div> ))} </div> </div> </section> ); }; export default Skills;
