import { type ReactNode } from 'react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';

interface Props {
  title: string;
  subtitle: string;
  breadcrumb: string;
  children?: ReactNode;
}

export default function PlaceholderPage({ title, subtitle, breadcrumb, children }: Props) {
  return (
    <Layout>
      <PageHero title={title} subtitle={subtitle} breadcrumb={breadcrumb} />
      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        {children ?? (
          <div className="bg-slate-50 border border-navy-900/[0.06] rounded-2xl p-12 text-center">
            <p className="font-display font-bold text-navy-900 text-xl mb-2">This section is under active development</p>
            <p className="text-navy-700/70 text-[14px] max-w-md mx-auto">
              Content for this module of the DFI platform is being finalised in line with the approved
              website structure and feature specification.
            </p>
          </div>
        )}
      </section>
    </Layout>
  );
}
