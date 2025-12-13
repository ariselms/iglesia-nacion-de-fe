import ContactStatic from "@/components/ContactStatic";
import { JumbotronTopPage } from "@/components/global/jumbotrons";

export default function ContactPage() {
	return (
		<main>
      <JumbotronTopPage
        section="Contáctanos"
        section_description="Escoge entre las siguientes opciones para ponerte en contacto con nosotros."
      />
			<ContactStatic />
		</main>
	);
}
