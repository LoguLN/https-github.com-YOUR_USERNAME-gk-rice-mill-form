export const formOptions = {
  projectType: [
    { id: 'new', label: 'New Rice Mill Setup / புதிய ரைஸ் மில்' },
    { id: 'expansion', label: 'Expansion / விரிவாக்கம்' },
    { id: 'modification', label: 'Modification / மாற்றம்' },
    { id: 'repair', label: 'Repair / சேவை' },
  ],
  components: [
    { id: 'paddy-storage', label: 'Paddy Storage Bin / நெல் சேமிப்பு பின்' },
    { id: 'rice-storage', label: 'Rice Storage Bin / அரிசி சேமிப்பு பின்' },
    { id: 'parboiling', label: 'Parboiling Tank / பார்பாய்லிங் டேங்க்' },
    { id: 'dryer', label: 'Dryer Unit / டிரையர் யூனிட்' },
    { id: 'elevator', label: 'Elevator / எலிவேட்டர்' },
    { id: 'boiler', label: 'Boiler Tank / போய்லர் டேங்க்' },
    { id: 'conveyor', label: 'Conveyor / கன்வேயர்' },
    { id: 'tote-bin', label: 'Tote Bin / டோட் பின்' },
    { id: 'custom-fab', label: 'Custom Fabrication / தனிப்பயன் தயாரிப்பு' },
  ],
  batchType: [
    { id: 'manual', label: 'Manual / கையேடு' },
    { id: 'semi-automatic', label: 'Semi-Automatic / அரை தானியங்கி' },
    { id: 'fully-automatic', label: 'Fully Automatic / முழு தானியங்கி' },
  ],
  materialType: [
    { id: 'ms', label: 'Mild Steel (MS)' },
    { id: 'ss304', label: 'Stainless Steel (SS 304)' },
    { id: 'ss316', label: 'Stainless Steel (SS 316)' },
    { id: 'gi', label: 'GI Sheet' },
  ],
  thickness: [
    { id: '2mm', label: '2 mm' },
    { id: '3mm', label: '3 mm' },
    { id: '4mm', label: '4 mm' },
    { id: '5mm', label: '5 mm' },
    { id: '6mm', label: '6 mm' },
    { id: 'other', label: 'Other (Specify) / மற்றவை (குறிப்பிடவும்)' },
  ],
  designResponsibility: [
    { id: 'customer', label: 'Customer / வாடிக்கையாளர்' },
    { id: 'gk-industries', label: 'GK Industries' },
    { id: 'both', label: 'Both / இருவரும்' },
  ],
  surfaceFinish: [
    { id: 'painted', label: 'Painted' },
    { id: 'powder-coated', label: 'Powder Coated' },
    { id: 'polished', label: 'Polished' },
    { id: 'raw', label: 'Raw Finish' },
  ],
  qualityStandard: [
    { id: 'industrial', label: 'Industrial / தொழில்துறை' },
    { id: 'food-grade', label: 'Food Grade / உணவு தரம்' },
  ],
};
