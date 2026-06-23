import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';
import DirectorateCard from '../components/DirectorateCard';
import QuickLinks from '../components/QuickLinks';
import { directorates } from '../data/directorates';

export default function DirectoratesPage() {
  return (
    <Layout>
      <PageHero
        breadcrumb="Home / Directorates"
        title="Our Directorates"
        subtitle="The directorates of DFI work together to promote a safe, healthy and productive working environment across all industries."
      />

      <section className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-green-700 font-bold text-[12.5px] tracking-[0.18em] uppercase mb-2">Organizational Structure</p>
          <h2 className="font-display font-extrabold text-navy-900 text-2xl sm:text-3xl">Explore Our Directorates</h2>
          <span className="inline-block w-14 h-1.5 bg-green-500 rounded-full mt-4" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
          {directorates.map((d) => (
            <DirectorateCard key={d.slug} d={d} />
          ))}
        </div>
      </section>

      <QuickLinks />
    </Layout>
  );
}
