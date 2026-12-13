import { motion } from "framer-motion";
import { Download, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, skillGroups } from "@/data/profile";

const Resume = () => {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            <span className="text-gradient">My Resume</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Download my full resume or view my professional profile online
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="gap-2" onClick={() => {
              window.open(profile.resumeUrl, "_blank");
            }}>
              <Download className="w-5 h-5" />
              Download Resume
            </Button>
            <Button size="lg" className="gap-2" onClick={() => {
              window.open(profile.linkedin, "_blank");
            }}>
              <Linkedin className="w-5 h-5" />
              LinkedIn Profile
            </Button>
          </div>
        </motion.div>

        {/* Resume Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card border border-border rounded-lg p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold mb-2">JAIME ARRIOLA</h2>
              <p className="text-lg text-primary font-semibold mb-4">
                {profile.title}
              </p>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <span>{profile.location}</span>
                <span>•</span>
                <span>{profile.workMode}</span>
                <span>•</span>
                <span>{profile.phone}</span>
                <span>•</span>
                <a href={`mailto:${profile.email}`} className="hover:text-primary">
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="space-y-8">
              {/* Professional Summary */}
              <div>
                <h3 className="text-xl font-display font-bold mb-3 pb-2 border-b border-border">
                  Professional Summary
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {profile.summary}
                </p>
              </div>

              {/* Key Skills */}
              <div>
                <h3 className="text-xl font-display font-bold mb-3 pb-2 border-b border-border">
                  Key Skills
                </h3>
                <div className="space-y-4">
                  {skillGroups.map((group) => (
                    <div key={group.category}>
                      <h4 className="text-sm font-semibold text-foreground mb-2">{group.category}</h4>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 bg-secondary rounded text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Note */}
              <div className="text-center p-6 bg-muted/50 rounded-lg">
                <p className="text-muted-foreground">
                  Education, certifications, volunteering, and earlier roles are in the downloadable resume above. Dev roles are also listed on the About page.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Resume;
