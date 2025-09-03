/** @type {import('next').NextConfig} */
export default {
  async redirects() {
    return [
      {
        source: "/",
        destination: "/boot-up",
        permanent: true,
      },
    ];
  },
};
