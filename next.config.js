/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                hostname: "oaidalleapiprodscus.blob.core.windows.net",
            },
            {
                hostname: "res.cloudinary.com",
            }
        ]
    }
}

module.exports = nextConfig
