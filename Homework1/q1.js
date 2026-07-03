Student ={
    name: 'Ritam Samanta',
    subject: ['Machine Learning', 'Big Data Analytics', 'Department Optional Course - 1', 'Department Optional Course - 2', 'Department Optional Course - 3','Honours in Artificial Intelligence and Machine Learning'],
    grade: ['A', 'B', 'C', 'B', 'D', 'C']
}
console.log("Student Grades:\n" + Student.subject.map((subject, index) => `${subject}: ${Student.grade[index]}`).join('\n'));