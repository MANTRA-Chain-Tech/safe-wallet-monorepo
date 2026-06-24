import type { TemplateConfig } from './constants.extra'

const TEMPLATE_CONFIG = {
  EIP155: false,
  SUPPORTED_VERSIONS: ['1.3.0', '1.4.1'],
  SAFE_UTILS_SUPPORTED: false,
  EXTRA_FOOTER_LINKS: [],
  LOGO_DIMENSIONS: {
    HEADER: {
      H: '30px',
    },
    WELCOME: {
      W: '120px',
      H: '40px',
    },
  },
  IS_LICENSED: false,
} as TemplateConfig
export default TEMPLATE_CONFIG
