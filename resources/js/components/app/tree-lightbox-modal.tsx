import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { type TreeImageUrls } from "@/lib/tree-stock";

interface TreeLightboxModalProps {
    isOpen: boolean;
    images: TreeImageUrls[];
    commonName: string;
    initialSlide: number;
    onClose: () => void;
}

export function TreeLightboxModal({
    isOpen,
    images,
    commonName,
    initialSlide,
    onClose,
}: TreeLightboxModalProps) {
    const slides = images.map((img, idx) => ({
        src: img.original || img.large,
        alt: `${commonName} full view ${idx + 1}`,
    }));

    return (
        <Lightbox
            open={isOpen}
            close={onClose}
            index={initialSlide}
            slides={slides}
            plugins={[Zoom]}
            carousel={{ finite: images.length <= 1 }}
            styles={{
                root: {
                    "--yarl__portal_zindex": 9999,
                    "--yarl__color_backdrop": "rgba(20, 37, 28, 0.95)",
                },
            }}
        />
    );
}
