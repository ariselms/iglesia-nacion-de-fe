import { ContainerParagraph } from "@/components/containers";
import { JumbotronTopPage } from "@/components/global/jumbotrons";

export default function StorePage() {
  return (
		<main>
			<JumbotronTopPage
				section="Tienda"
				section_description="Encuentra artículos cristianos y apoya nuestro ministerio."
			/>
			<div className="py-20 bg-gray-900 text-white">
				<ContainerParagraph>
					<p className="px-4">Esta funcionalidad estará disponible pronto.</p>
				</ContainerParagraph>
			</div>
		</main>
	);
}
