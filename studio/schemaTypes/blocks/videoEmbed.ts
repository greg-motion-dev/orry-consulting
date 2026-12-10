import { defineField, defineType } from "sanity";
import { PlayIcon } from "@sanity/icons/Play";

const TIKTOK_VIDEO_URL_PATTERN = /^https:\/\/(www\.)?tiktok\.com\/@[\w.-]+\/video\/\d+/;

export const videoEmbed = defineType({
  name: "videoEmbed",
  title: "TikTok-Video",
  type: "object",
  icon: PlayIcon,
  description: "Das Video lädt erst, wenn Besucher:innen externen Medien zustimmen.",
  fields: [
    defineField({
      name: "platform",
      title: "Plattform",
      type: "string",
      options: { list: [{ title: "TikTok", value: "tiktok" }] },
      initialValue: "tiktok",
      readOnly: true,
      hidden: true,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "videoUrl",
      title: "Link zum Video",
      description: "Zum Beispiel https://www.tiktok.com/@orryana/video/1234567890",
      type: "url",
      validation: (rule) =>
        rule.required().custom((value) =>
          !value || TIKTOK_VIDEO_URL_PATTERN.test(value) ? true : "Bitte füge den Link zu einem einzelnen TikTok-Video ein.",
        ),
    }),
    defineField({
      name: "caption",
      title: "Bildunterschrift",
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "caption", subtitle: "videoUrl" },
  },
});
