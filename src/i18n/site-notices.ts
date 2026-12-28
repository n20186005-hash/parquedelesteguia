import type { Locale } from "./translations";

const notices = {
  es: {
    home: "Volver al inicio",
    privacyTitle: "Política de privacidad",
    privacyDescription: "Privacidad de la guía independiente del Parque del Este, Caracas.",
    privacy: [
      [
        "Alcance",
        "Esta política corresponde a la guía independiente del Parque del Este, en Caracas, Venezuela."
      ],
      [
        "Datos y medición",
        "Este sitio no tiene un formulario de contacto ni activa Google Analytics o anuncios de Google. El servicio de alojamiento recibe los datos técnicos necesarios para atender las solicitudes de visita."
      ],
      [
        "Mapas y enlaces externos",
        "La página de inicio incluye un mapa de Google. Al cargarse el mapa o al abrir un enlace externo, el proveedor correspondiente puede tratar datos de acuerdo con sus propias políticas."
      ],
      [
        "Preferencias de cookies",
        "Los controles de la página de cookies solo cambian la selección en esa página. No se guardan ni modifican la configuración de los servicios externos."
      ]
    ],
    googlePrivacy: "Política de privacidad de Google",
    googleTerms: "Condiciones adicionales de Google Maps",
    termsTitle: "Condiciones de uso",
    termsDescription: "Condiciones de uso de la guía independiente del Parque del Este, Caracas.",
    terms: [
      [
        "Aceptación",
        "Al usar esta guía, aceptas estas condiciones y las normas aplicables."
      ],
      [
        "Guía independiente",
        "Este sitio ofrece información para visitar el Parque del Este, en Caracas, Venezuela. Es una guía independiente y no está afiliada a la administración del parque."
      ],
      [
        "Información para la visita",
        "Los horarios, los precios y las reglas pueden cambiar. Confirma los detalles antes de salir."
      ],
      [
        "Contenido y derechos de autor",
        "Para reutilizar contenido original de la guía, solicita permiso cuando corresponda. El material de terceros, incluidas las fotos con créditos, se rige por sus propias licencias."
      ],
      [
        "Durante la visita",
        "La guía ofrece información general. Comprueba las condiciones del lugar, sigue las indicaciones locales y toma tus propias decisiones de seguridad. En la medida permitida por la ley aplicable, la guía no se hace responsable de las pérdidas derivadas del uso de su información."
      ]
    ],
    cookiesTitle: "Preferencias de cookies",
    cookiesDescription: "Consulta cómo funcionan las preferencias locales de esta guía.",
    cookiesIntro: "Puedes cambiar estas opciones de ejemplo. Los cambios solo se aplican a esta página abierta y se pierden cuando la recargas.",
    cookiesNote: "Estas opciones no crean cookies, no activan Google Analytics ni anuncios y no controlan servicios externos como el mapa de Google.",
    cookiesConfirm: "Confirmar selección",
    cookiesReset: "Desmarcar opciones",
    cookiesFeedback: "Se confirmó la selección en esta página. No se guardaron preferencias.",
    selected: "Marcada",
    unselected: "Sin marcar",
    cookieCategories: [
      [
        "Necesarias",
        "Ejemplo de funciones necesarias para mostrar el sitio."
      ],
      [
        "Analíticas",
        "Ejemplo de medición de visitas. La guía no activa Google Analytics."
      ],
      [
        "Preferencias",
        "Ejemplo de una preferencia de navegación."
      ],
      [
        "Publicidad",
        "Ejemplo de una opción de publicidad. La guía no activa anuncios de Google."
      ]
    ]
  },
  en: {
    home: "Back to homepage",
    privacyTitle: "Privacy policy",
    privacyDescription: "Privacy information for the independent Parque del Este guide in Caracas.",
    privacy: [
      [
        "Scope",
        "This policy covers the independent guide to Parque del Este in Caracas, Venezuela."
      ],
      [
        "Data and measurement",
        "This site has no contact form and does not activate Google Analytics or Google ads. The hosting service receives the technical information needed to respond to page requests."
      ],
      [
        "Maps and external links",
        "The homepage includes an embedded Google map. When the map loads or you open an external link, the provider may handle data according to its own policies."
      ],
      [
        "Cookie preferences",
        "The controls on the cookies page only change the selection on that page. They do not save preferences or change the settings of external services."
      ]
    ],
    googlePrivacy: "Google Privacy Policy",
    googleTerms: "Google Maps Additional Terms of Service",
    termsTitle: "Terms of use",
    termsDescription: "Terms of use for the independent Parque del Este guide in Caracas.",
    terms: [
      [
        "Acceptance",
        "By using this guide, you agree to these terms and applicable rules."
      ],
      [
        "Independent guide",
        "This site provides visitor information for Parque del Este in Caracas, Venezuela. It is an independent guide and is unaffiliated with the park’s administration."
      ],
      [
        "Visitor information",
        "Opening hours, prices and rules may change. Check the details before travelling."
      ],
      [
        "Content and copyright",
        "Obtain permission where required when reusing original guide content. Third-party material, including credited photographs, follows its own license terms."
      ],
      [
        "At the park",
        "This guide provides general information. Check local conditions, follow posted rules and make your own safety decisions. To the extent permitted by applicable law, the guide is not responsible for losses arising from use of its information."
      ]
    ],
    cookiesTitle: "Cookie preferences",
    cookiesDescription: "How the guide’s local preference controls work.",
    cookiesIntro: "You can change these example choices. They apply only to this open page and reset when you reload it.",
    cookiesNote: "These choices do not create cookies, activate Google Analytics or ads, or control external services such as the Google map.",
    cookiesConfirm: "Confirm choices",
    cookiesReset: "Clear optional choices",
    cookiesFeedback: "Choices confirmed for this page. No preferences were saved.",
    selected: "Selected",
    unselected: "Unselected",
    cookieCategories: [
      [
        "Essential",
        "An example of functions needed to display the site."
      ],
      [
        "Analytics",
        "An example of visit measurement. The guide does not activate Google Analytics."
      ],
      [
        "Preferences",
        "An example of a browsing preference."
      ],
      [
        "Advertising",
        "An example of an advertising preference. The guide does not activate Google ads."
      ]
    ]
  },
  zh: {
    home: "返回首頁",
    privacyTitle: "隱私政策",
    privacyDescription: "卡拉卡斯東方公園獨立旅遊指南的隱私說明。",
    privacy: [
      [
        "適用範圍",
        "本政策適用於介紹委內瑞拉卡拉卡斯東方公園（Parque del Este）的獨立旅遊指南。"
      ],
      [
        "資料與流量分析",
        "本站沒有聯絡表單，也未啟用 Google Analytics 或 Google 廣告。主機服務會接收處理網頁請求所需的技術資料。"
      ],
      [
        "地圖與外部連結",
        "首頁內嵌 Google 地圖。載入地圖或開啟外部連結時，相關服務提供者可能依照自身政策處理資料。"
      ],
      [
        "Cookie 偏好",
        "Cookie 頁面的控制項僅改變該頁面上的選項，不會儲存偏好或更改外部服務的設定。"
      ]
    ],
    googlePrivacy: "Google 隱私權政策",
    googleTerms: "Google 地圖附加服務條款",
    termsTitle: "使用條款",
    termsDescription: "卡拉卡斯東方公園獨立旅遊指南的使用條款。",
    terms: [
      [
        "接受條款",
        "使用本指南即表示您同意遵守本條款及適用規定。"
      ],
      [
        "獨立旅遊指南",
        "本站提供委內瑞拉卡拉卡斯東方公園（Parque del Este）的遊覽資訊，為獨立指南，與公園管理方無隸屬關係。"
      ],
      [
        "遊覽資訊",
        "開放時間、費用和規則可能變動，出發前請確認。"
      ],
      [
        "內容與著作權",
        "如需再次使用本指南的原創內容，請在必要時取得許可。已標示來源的照片等第三方素材仍適用各自的授權條款。"
      ],
      [
        "園內遊覽",
        "本指南提供一般資訊。請確認現場狀況、遵守當地規定，並自行判斷遊覽是否安全。 在適用法律允許的範圍內，本指南不對因使用其資訊而造成的損失負責。"
      ]
    ],
    cookiesTitle: "Cookie 偏好",
    cookiesDescription: "了解本指南的頁面偏好控制項。",
    cookiesIntro: "您可以調整以下示範選項。變更只在目前開啟的頁面有效，重新載入後即會重設。",
    cookiesNote: "這些選項不會建立 Cookie、啟用 Google Analytics 或廣告，也不會控制 Google 地圖等外部服務。",
    cookiesConfirm: "確認選項",
    cookiesReset: "取消選用項目",
    cookiesFeedback: "已確認目前頁面的選項，偏好未被儲存。",
    selected: "已選取",
    unselected: "未選取",
    cookieCategories: [
      [
        "必要功能",
        "顯示網站所需功能的示範。"
      ],
      [
        "流量分析",
        "瀏覽量統計的示範。本站未啟用 Google Analytics。"
      ],
      [
        "偏好",
        "瀏覽偏好的示範。"
      ],
      [
        "廣告",
        "廣告偏好的示範。本站未啟用 Google 廣告。"
      ]
    ]
  }
} satisfies Record<Locale, Record<string, string | [string, string][]>>;

export function getSiteNotices(lang: string) {
  return lang === "es" ? notices.es : lang === "zh" ? notices.zh : notices.en;
}
