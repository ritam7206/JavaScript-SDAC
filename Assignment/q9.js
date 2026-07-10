    // Create a Course class with a parameterized constructor that takes courseName,
    // courseCode, and instructor as parameters and assigns them to class attributes. 

    class Course 
    {
        courseName;
        courseCode;
        instructor;

        showCourseDetails()
        {
            console.log(`Course Details:\nCourse Name: ${this.courseName}\nCourse Code: ${this.courseCode}\nInstructor: ${this.instructor}\n`);
        }

        constructor(courseName,courseCode,instructor)
        {
            this.courseName = courseName;
            this.courseCode = courseCode;
            this.instructor = instructor;
        }
    }

    const course1 = new Course("DATA VISUALIZATION (Power BI)",'MHPRP_ANDP-5418','Abhishek Pratap');
    const course2 = new Course("DATA VISUALIZATION (Advance Python Programming)",'MHPRP_ANDP-5418','Vishal Gavaskar');

    course1.showCourseDetails();
    course2.showCourseDetails();

