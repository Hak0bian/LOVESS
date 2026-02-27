import worker from '../assets/images/prof.png'
import WorkerAccordions from '../components/worker/WorkerAccordions'
import WorkerAdvantages from '../components/worker/WorkerAdvantages'
import WorkerHeader from '../components/worker/WorkerHeader'

const WorkerPage = () => {
    return (
        <div>
            <img src={worker} />
            <WorkerHeader />
            <div className='px-4'>
                <WorkerAdvantages />
                <WorkerAccordions />
            </div>
        </div>
    )
}

export default WorkerPage