import { useEffect, useMemo, useState } from 'react';
import { CALLORA_PROJECTS, CALLORA_SERVICES, ProjectItem, ServiceItem } from '../../data/calloraData';
import { ServiceRichDetail } from '../../data/serviceDetailsTypes';
import { applyRouteSeo } from '../../utils/seo';
import { ProjectDetailModal } from '../ProjectDetailModal';
import { ServiceHeroBanner } from './ServiceHeroBanner';
import { ServiceIntroSection } from './ServiceIntroSection';
import { ServiceShowcaseBanner } from './ServiceShowcaseBanner';
import { ServiceStickyCapabilities } from './ServiceStickyCapabilities';
import { ServiceUseCasesSection } from './ServiceUseCasesSection';
import { ServiceProcessTimeline } from './ServiceProcessTimeline';
import { ServiceWhyCalloraSection } from './ServiceWhyCalloraSection';
import { ServiceFaqAccordion } from './ServiceFaqAccordion';
import { ServiceRelatedSection } from './ServiceRelatedSection';
import { ServiceFinalCta } from './ServiceFinalCta';

interface ServiceDetailViewProps {
  service: ServiceItem;
  detail: ServiceRichDetail;
  detailBySlug: Record<string, ServiceRichDetail>;
  onNavigate: (path: string) => void;
}

export function ServiceDetailView({
  service,
  detail,
  detailBySlug,
  onNavigate,
}: ServiceDetailViewProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedProjectOrigin, setSelectedProjectOrigin] = useState<DOMRect | null>(null);

  const projectsById = useMemo(() => {
    const map = new Map<string, ProjectItem>();
    for (const p of CALLORA_PROJECTS) {
      map.set(p.id, p);
    }
    return map;
  }, []);

  const relatedServices = useMemo(() => {
    return detail.relatedSlugs
      .map((s) => CALLORA_SERVICES.find((item) => item.slug === s))
      .filter((item): item is ServiceItem => Boolean(item))
      .map((item) => {
        const relDetail = detailBySlug[item.slug];
        return {
          service: item,
          thumbnail: relDetail?.heroImage ?? detail.heroImage,
          thumbnailAlt: relDetail?.heroAlt ?? item.title,
        };
      });
  }, [detail.heroImage, detail.relatedSlugs, detailBySlug]);

  const relatedProjects = useMemo(() => {
    return detail.relatedProjectIds
      .map((id) => projectsById.get(id))
      .filter((p): p is ProjectItem => Boolean(p));
  }, [detail.relatedProjectIds, projectsById]);

  useEffect(() => {
    const canonicalPath = `/services/${service.slug}`;
    applyRouteSeo({
      title: detail.seoTitle,
      description: detail.seoDescription,
      canonicalPath,
      structuredData: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          serviceType: service.title,
          description: detail.seoDescription,
          url: `https://callora.co.in${canonicalPath}`,
          provider: {
            '@type': 'Organization',
            name: 'Callora',
            url: 'https://callora.co.in',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://callora.co.in/' },
            { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://callora.co.in/services' },
            {
              '@type': 'ListItem',
              position: 3,
              name: service.title,
              item: `https://callora.co.in${canonicalPath}`,
            },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: detail.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    });
  }, [detail.faqs, detail.seoDescription, detail.seoTitle, service.slug, service.title]);

  const scrollToCapabilities = () => {
    const el = document.getElementById('capabilities-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookConsultation = (serviceTitle: string) => {
    onNavigate(`/appointment?service=${encodeURIComponent(serviceTitle)}`);
  };

  return (
    <main className="min-h-screen bg-white">
      <ServiceHeroBanner
        index={service.index}
        title={service.title}
        categoryLabel={detail.categoryLabel}
        headline={detail.heroHeadline}
        subtitle={detail.heroSubtitle}
        heroImage={detail.heroImage}
        heroAlt={detail.heroAlt}
        isPrimary={service.isPrimary}
        onNavigate={onNavigate}
        onExploreCapabilities={scrollToCapabilities}
      />

      <ServiceIntroSection
        title={service.title}
        overview={detail.introOverview}
        challenge={detail.introChallenge}
        approach={detail.introApproach}
        outcomes={service.outcomes}
        visualImage={detail.introVisualImage}
        visualAlt={detail.introVisualAlt}
        visualCaption={detail.introVisualCaption}
        differentiation={service.differentiation}
        onNavigate={onNavigate}
      />

      <ServiceShowcaseBanner
        eyebrow={detail.showcaseEyebrow}
        headline={detail.showcaseHeadline}
        description={detail.showcaseDescription}
        image={detail.showcaseImage}
        alt={detail.showcaseAlt}
      />

      <ServiceStickyCapabilities
        slug={service.slug}
        serviceTitle={service.title}
        sectionHeadline={detail.capabilitiesHeadline}
        sectionSubtitle={detail.capabilitiesSubtitle}
        capabilities={detail.capabilities}
      />

      <ServiceUseCasesSection
        serviceTitle={service.title}
        useCases={detail.useCases}
        projectsById={projectsById}
        onOpenProject={(project, rect) => {
          setSelectedProjectOrigin(rect ?? null);
          setSelectedProject(project);
        }}
        onBookService={handleBookConsultation}
      />

      <ServiceProcessTimeline
        serviceTitle={service.title}
        steps={detail.processSteps}
      />

      <ServiceWhyCalloraSection
        serviceTitle={service.title}
        items={detail.whyCalloraItems}
        visualImage={detail.whyVisualImage}
        visualAlt={detail.whyVisualAlt}
        visualBadge={detail.whyVisualBadge}
        visualSummary={detail.whyVisualSummary}
      />

      <ServiceFaqAccordion
        serviceTitle={service.title}
        faqs={detail.faqs}
      />

      <ServiceRelatedSection
        relatedServices={relatedServices}
        relatedProjects={relatedProjects}
        onNavigate={onNavigate}
        onOpenProject={(project, rect) => {
          setSelectedProjectOrigin(rect ?? null);
          setSelectedProject(project);
        }}
      />

      <ServiceFinalCta
        serviceTitle={service.title}
        onBookConsultation={handleBookConsultation}
      />

      <ProjectDetailModal
        project={selectedProject}
        originRect={selectedProjectOrigin}
        onClose={() => setSelectedProject(null)}
        onBookConsultation={() => handleBookConsultation(service.title)}
      />
    </main>
  );
}
