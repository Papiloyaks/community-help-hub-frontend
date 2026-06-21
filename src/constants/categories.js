import {
  RiBrushLine, RiToolsLine, RiFlashlightLine, RiHammerLine,
  RiPaintBrushLine, RiLeafLine, RiBookOpenLine, RiRestaurantLine,
  RiLockLine, RiCarLine, RiScissorsLine, RiCameraLine,
} from 'react-icons/ri'

export const CATEGORIES = [
  { id: 'cleaning',     label: 'Cleaning',     icon: RiBrushLine },
  { id: 'plumbing',     label: 'Plumbing',     icon: RiToolsLine },
  { id: 'electrical',   label: 'Electrical',   icon: RiFlashlightLine },
  { id: 'carpentry',    label: 'Carpentry',    icon: RiHammerLine },
  { id: 'painting',     label: 'Painting',     icon: RiPaintBrushLine },
  { id: 'landscaping',  label: 'Landscaping',  icon: RiLeafLine },
  { id: 'tutoring',     label: 'Tutoring',     icon: RiBookOpenLine },
  { id: 'catering',     label: 'Catering',     icon: RiRestaurantLine },
  { id: 'security',     label: 'Security',     icon: RiLockLine },
  { id: 'transport',    label: 'Transport',    icon: RiCarLine },
  { id: 'tailoring',    label: 'Tailoring',    icon: RiScissorsLine },
  { id: 'photography',  label: 'Photography',  icon: RiCameraLine },
]