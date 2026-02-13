import React from 'react';
import { AlertTriangle, ExternalLink, MessageCircle } from 'lucide-react';
import { welcomeContent, quickLinks } from '../../data/mock';

const WelcomePage = () => {
  return (
    <div className="max-w-4xl">
      {/* Warning Banner */}
      <div className="bg-[#FEF3C7] border border-[#F59E0B]/20 rounded-lg p-4 mb-8 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-[#92400E] leading-relaxed">
          Please keep in mind that this is a publicly-available demo instance that we periodically reset. DO NOT input any sensitive information or credentials.
        </p>
      </div>

      {/* Main Content */}
      <h1 className="text-4xl font-bold text-[#172940] mb-6">
        {welcomeContent.title}
      </h1>

      <h2 className="text-xl font-semibold text-[#172940] mb-4">
        {welcomeContent.subtitle}
      </h2>

      <p className="text-gray-600 leading-relaxed mb-8">
        {welcomeContent.description}
      </p>

      {/* Quick Links */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-[#172940] mb-4">Quick links:</h3>
        <ul className="space-y-2">
          {quickLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                className="inline-flex items-center gap-2 text-[#6644FF] hover:text-[#5533EE] hover:underline transition-colors"
              >
                <span className="text-lg">{link.emoji}</span>
                <span>{link.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* About Directus */}
      <div className="prose prose-slate max-w-none">
        <p className="text-gray-600 leading-relaxed mb-6">
          Directus is a flexible backend and CMS that provides everyone on your team, regardless of technical skill, equal access to data (content, assets, and more) for any application or project.
        </p>

        <p className="text-gray-600 leading-relaxed mb-6">
          Right now, you're in our <span className="font-semibold text-[#172940]">Data Studio</span>. This app provides users with a user-friendly and intuitive interface to{' '}
          <a href="#" className="text-[#6644FF] hover:underline">create</a> and{' '}
          <a href="#" className="text-[#6644FF] hover:underline">manage collections</a>,{' '}
          <a href="#" className="text-[#6644FF] hover:underline">definition of relationships</a>, and{' '}
          <a href="#" className="text-[#6644FF] hover:underline">set access permissions</a>.
        </p>

        <p className="text-gray-600 leading-relaxed mb-8">
          Additionally, you can build{' '}
          <a href="#" className="text-[#6644FF] hover:underline">automations</a> and{' '}
          <a href="#" className="text-[#6644FF] hover:underline">dashboards</a> for internal applications.
        </p>

        <h2 className="text-2xl font-bold text-[#172940] mb-4">
          What can I do with Directus?
        </h2>

        <p className="text-gray-600 mb-4">With Directus, you can easily:</p>

        <ul className="space-y-2 text-gray-600">
          {welcomeContent.whatCanYouDo.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-[#6644FF] mt-1.5">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default WelcomePage;
