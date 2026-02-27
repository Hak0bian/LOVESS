import ClientAccordions from "../components/client/ClientAccordions"
import ClientAdvantages from "../components/client/ClientAdvantages"
import ClientHeader from "../components/client/ClientHeader"
import client from '../assets/images/client.png'


const ClientPage = () => {
  return (
    <div>
      <img src={client} />
      <ClientHeader />
      <div className="px-4">
        <ClientAdvantages />
        <ClientAccordions />
      </div>
    </div>
  )
}

export default ClientPage