import { ContainerParagraph } from "@/components/containers";
import { JumbotronTopPage } from "@/components/global/jumbotrons";

export default function DonatePage() {
  return (
		<main>
			<JumbotronTopPage
				section="Donar"
				section_description="Si deseas apoyar nuestro ministerio con tu donació, no dudes en ponerte en contacto."
			/>
			<div className="py-20 bg-gray-900 text-white">
				<ContainerParagraph>
					<p className="px-4">Esta funcionalidad estará disponible pronto.</p>
				</ContainerParagraph>
			</div>
		</main>
	);
}
