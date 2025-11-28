import React from 'react' {useState}
import use-State from 'react-dom'
function<event-calender>{
  const [events, setEvents] = useState<Array<{id: number; title: string; date: string}>>([])
    const [title, setTitle] = useState<string>('')
    const [date, setDate] = useState<string>('')

    const addEvent = () => {    
        if (title && date) {
            const newEvent = {id: Date.now(), title, date}
            setEvents([...events, newEvent])
            setTitle('')
            setDate('')
        }           
    }

    const deleteEvent = (id: number) => {
        setEvents(events.filter(event => event.id !== id))
    }
    return (
        <div>
            <h1>Event Calendar</h1>
            <input   
                type="text"
                placeholder="Event Title"
                value={title}           
                onChange={e => setTitle(e.target.value)}
            />
            <input
                type="date"
                value={date}            
                onChange={e => setDate(e.target.value)} 
            />      
            <button onClick={addEvent}>Add Event</button>
            <ul>
                {events.map(event => (
                    <li key={event.id}>
                        {event.title} - {event.date}

                        <button onClick={() => deleteEvent(event.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default event-calender
const EventCalendar: React.FC = () => {
    const [events, setEvents] = useState<Array<{id: number; title: string; date: string}>>([])
    const [title, setTitle] = useState<string>('')
    const [date, setDate] = useState<string>('')
    const addEvent = () => {
        if (title && date) {
            const newEvent = {id: Date.now(), title, date}
            setEvents([...events, newEvent])
            setTitle('')
            setDate('')
        }
    }
    const deleteEvent = (id: number) => {
        setEvents(events.filter(event => event.id !== id))


    }
    