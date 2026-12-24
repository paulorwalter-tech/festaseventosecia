import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  // As artes de /arte leem estes arquivos do disco; sem isto eles não vão para a função na Vercel.
  outputFileTracingIncludes: {
    '/arte/**': ['./src/assets/fontes/*.woff', './public/ilustracoes/*.svg', './public/marca/*.svg'],
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
