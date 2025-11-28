import React from 'react' {useState}
import use-State from 'react-use-state'
function <course-registration>(){
    register const [course, setCourse] = useState<string>('');
 course-registration
    return (
        <div>
            <h2>Course Registration</h2>
            <input 
                type="text"    
                value={course}
                onChange={(e) => setCourse(e.target.value)} 
                placeholder="Enter course name" 
            />
            <button onClick={() => alert(`Registered for course: ${course}`)}>
                Register
            </button>
        </div>
    );
    };
export default course-registration;

}