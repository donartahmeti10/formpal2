import { FormattedMessage } from "react-intl";

import features1 from "../../../assets/nav/smart-notifications.svg";
import features2 from "../../../assets/nav/machine-learning.svg";
import features3 from "../../../assets/nav/security.png";
import features4 from "../../../assets/nav/marketing.png";
import features5 from "../../../assets/nav/Group 11280.png";
import features6 from "../../../assets/nav/book(1).png";

import featuresicon1 from "../../../assets/signup/smart-notifications.png";
import featuresicon2 from "../../../assets/signup/machine-learning.png";
import featuresicon3 from "../../../assets/signup/security.png";
import featuresicon4 from "../../../assets/signup/marketing.png";
import featuresicon5 from "../../../assets/signup/Group 11280.png";
import featuresicon6 from "../../../assets/signup/book(1).png";

import about1 from "../../../assets/megamenu/_1821921637408.png";
import about2 from "../../../assets/megamenu/Icon feather-users.png";
import about3 from "../../../assets/megamenu/Icon awesome-video.png";
import about4 from "../../../assets/megamenu/Layer_1.png";
import about5 from "../../../assets/megamenu/Icon feather-file-text.png";
import about6 from "../../../assets/megamenu/Icon feather-info.png";

export const Data = [
  {
    id: 1,
    to: "/forms",
    icon: features1,
    title: <FormattedMessage id="forms"/>,
    paragraf: (
      <FormattedMessage
        id="features-text1"
      />
    ),
  },
  {
    id: 4,
    to: "/",
    icon: features4,
    title: (
      <FormattedMessage
        id="external-integrations"
      />
    ),
    paragraf: (
      <FormattedMessage
        id="features-text4"
      />
    ),
  },
  {
    id: 2,
    to: "/datamenagement",
    icon: features2,
    title: (
      <FormattedMessage id="data-management"/>
    ),
    paragraf: (
      <FormattedMessage
        id="features-text2"
      />
    ),
  },
  {
    id: 5,
    to: "/",
    icon: features5,
    title: (
      <FormattedMessage id="email-templates"/>
    ),
    paragraf: (
      <FormattedMessage
        id="features-text5"
      />
    ),
  },
  {
    id: 3,
    to: "/",
    icon: features3,
    title: <FormattedMessage id="security"/>,
    paragraf: (
      <FormattedMessage id="features-text3" />
    ),
  },

  {
    id: 6,
    to: "/",
    icon: features6,
    title: (
      <FormattedMessage
        id="api-documentation"
      />
    ),
    paragraf: (
      <FormattedMessage
        id="features-text6"
      />
    ),
  },
];

export const Data1 = [
  {
    id: 1,
    to: "/",
    icon: about1,
    title: (
      <FormattedMessage id="about-formpal"/>
    ),
    paragraf: (
      <FormattedMessage id="about-text1" />
    ),
  },
  {
    id: 4,
    to: "/",
    icon: about4,
    title: (
      <FormattedMessage id="contact-support" />
    ),
    paragraf: (
      <FormattedMessage
        id="about-text4"
      />
    ),
  },
  {
    id: 2,
    to: "/",
    icon: about2,
    title: (
      <FormattedMessage
        id="customer-stories"
      />
    ),
    paragraf: (
      <FormattedMessage
        id="about-text2"
      />
    ),
  },
  {
    id: 5,
    to: "/",
    icon: about5,
    title: (
      <FormattedMessage id="best-practices"/>
    ),
    paragraf: (
      <FormattedMessage
        id="about-text5"
      />
    ),
  },
  {
    id: 3,
    to: "/",
    icon: about3,
    title: (
      <FormattedMessage
        id="how-formpal-works"
      />
    ),
    paragraf: (
      <FormattedMessage
        id="about-text3"
      />
    ),
  },

  {
    id: 6,
    to: "/faqs",
    icon: about6,
    title: <FormattedMessage id="faq-s" />,
    paragraf: (
      <FormattedMessage
        id="about-text6"
      />
    ),
  },
];

export const Data3 = [
  {
    id: 1,
    to: "/forms",
    icon: featuresicon1,
    title: <FormattedMessage id="forms"/>,
    paragraf: (
      <FormattedMessage
        id="features-text1"
      />
    ),
  },
  {
    id: 4,
    to: "/",
    icon: featuresicon4,
    title: (
      <FormattedMessage
        id="external-integrations"
      />
    ),
    paragraf: (
      <FormattedMessage
        id="features-text4"
      />
    ),
  },
  {
    id: 2,
    to: "/datamenagement",
    icon: featuresicon2,
    title: (
      <FormattedMessage id="data-management" />
    ),
    paragraf: (
      <FormattedMessage
        id="features-text2"
      />
    ),
  },
  {
    id: 5,
    to: "/",
    icon: featuresicon5,
    title: (
      <FormattedMessage id="email-templates" />
    ),
    paragraf: (
      <FormattedMessage
        id="features-text5"
      />
    ),
  },
  {
    id: 3,
    to: "/",
    icon: featuresicon3,
    title: <FormattedMessage id="security"/>,
    paragraf: (
      <FormattedMessage id="features-text3" />
    ),
  },

  {
    id: 6,
    to: "/",
    icon: featuresicon6,
    title: (
      <FormattedMessage
        id="api-documentation"
      />
    ),
    paragraf: (
      <FormattedMessage
        id="features-text6"
      />
    ),
  },
];
