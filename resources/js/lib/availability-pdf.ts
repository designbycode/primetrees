import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import mainLogo from "@/../images/main-logo.png";
import {
    resolveSiteSettings,
    type SiteSettings,
} from "@/hooks/use-site-settings";

export interface AvailabilityPdfRow {
    commonName: string;
    botanicalName?: string;
    containerSize: string;
    quantity: number;
}

interface GenerateAvailabilityPdfOptions {
    rows: AvailabilityPdfRow[];
    lastUpdatedLabel: string;
    siteSettings?: Partial<SiteSettings>;
}

function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(err);
        img.src = src;
    });
}

/**
 * Generates and downloads a branded Prime Trees Availability List PDF
 * with company & nursery location details and an Excel-style grid table.
 */
export async function downloadAvailabilityPdf({
    rows,
    lastUpdatedLabel,
    siteSettings,
}: GenerateAvailabilityPdfOptions): Promise<void> {
    const settings = resolveSiteSettings(siteSettings);
    const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const marginX = 14;
    const contentWidth = pageWidth - marginX * 2;

    // Top accent bar
    doc.setFillColor(20, 83, 45);
    doc.rect(0, 0, pageWidth, 4, "F");

    // Logo (top-left, preserving aspect ratio)
    let headerBottomY = 38;
    try {
        const logoImg = await loadImage(mainLogo);
        const targetHeight = 20;
        const aspect =
            logoImg.naturalWidth && logoImg.naturalHeight
                ? logoImg.naturalWidth / logoImg.naturalHeight
                : 1.5;
        const targetWidth = Math.min(targetHeight * aspect, 46);
        const finalHeight = targetWidth / aspect;
        doc.addImage(logoImg, "PNG", marginX, 11, targetWidth, finalHeight);
        headerBottomY = Math.max(headerBottomY, 11 + finalHeight + 6);
    } catch {
        // Fallback text if logo fails to load
        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.setTextColor(20, 83, 45);
        doc.text("PRIME TREES", marginX, 20);
    }

    // Company & Place details (top-right aligned block)
    const rightX = pageWidth - marginX;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(20, 37, 28);
    doc.text("Prime Trees Wholesale Nursery", rightX, 14, { align: "right" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(75, 85, 80);
    const companyLines = [
        settings.farm_name,
        `${settings.street_address}, ${settings.city_postal}`,
        `Tel: ${settings.phone}  |  Email: ${settings.email}`,
        `Hours: ${settings.weekday_hours}  |  ${settings.weekend_hours}`,
    ];
    companyLines.forEach((line, idx) => {
        doc.text(line, rightX, 19.5 + idx * 4.3, { align: "right" });
    });

    // Divider line
    const dividerY = Math.max(headerBottomY, 39);
    doc.setDrawColor(196, 204, 198);
    doc.setLineWidth(0.35);
    doc.line(marginX, dividerY, pageWidth - marginX, dividerY);

    // Document title & metadata strip
    const titleY = dividerY + 7;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13.5);
    doc.setTextColor(20, 37, 28);
    doc.text("Wholesale Tree Availability List", marginX, titleY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(90, 100, 95);
    doc.text(
        `Updated: ${lastUpdatedLabel}   ·   ${rows.length} ${rows.length === 1 ? "line item" : "line items"}`,
        rightX,
        titleY,
        { align: "right" },
    );

    // Excel-style grid table
    const tableBody = rows.map((row) => [
        row.botanicalName
            ? `${row.commonName} (${row.botanicalName})`
            : row.commonName,
        row.containerSize,
        row.quantity.toLocaleString("en-ZA"),
    ]);

    autoTable(doc, {
        startY: titleY + 5,
        margin: { left: marginX, right: marginX, bottom: 16 },
        head: [["Name", "Liter Size", "Qty Available"]],
        body: tableBody,
        theme: "grid",
        styles: {
            font: "helvetica",
            fontSize: 8.5,
            cellPadding: { top: 2.2, right: 3, bottom: 2.2, left: 3 },
            textColor: [24, 34, 28],
            lineColor: [188, 196, 190],
            lineWidth: 0.25,
            valign: "middle",
        },
        headStyles: {
            fillColor: [20, 83, 45],
            textColor: [255, 255, 255],
            fontStyle: "bold",
            fontSize: 9,
            lineColor: [16, 66, 36],
            lineWidth: 0.3,
        },
        alternateRowStyles: {
            fillColor: [245, 248, 245],
        },
        columnStyles: {
            0: { cellWidth: contentWidth - 62, halign: "left" },
            1: { cellWidth: 32, halign: "center" },
            2: { cellWidth: 30, halign: "right" },
        },
    });

    const totalPages = doc.getNumberOfPages();
    for (let page = 1; page <= totalPages; page++) {
        doc.setPage(page);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(115, 125, 120);
        doc.text(
            `Prime Trees Wholesale Nursery · ${settings.farm_name} · ${settings.phone}`,
            marginX,
            pageHeight - 8,
        );
        doc.text(
            `Page ${page} of ${totalPages}`,
            pageWidth - marginX,
            pageHeight - 8,
            { align: "right" },
        );
    }

    doc.save("primetrees-availability-list.pdf");
}
