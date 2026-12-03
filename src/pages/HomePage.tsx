<RevealBlock className="rounded-3xl border-2 border-[#111111] bg-[#FFD426] p-7 shadow-pop lg:col-span-5">
            <span className="font-mono-tag text-xs font-bold uppercase">
              Fil conducteur
            </span>
            <h2 className="font-editorial mt-2 text-2xl font-bold sm:text-3xl">
              Du design à la communication 360°
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#111111]">
              {config.aboutStory}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/projets"
                className="rounded-xl border-2 border-[#111111] bg-white px-4 py-2 text-xs font-bold shadow-pop-sm"
              >
                Explorer mes projets
              </Link>
              <Link
                to="/cv"
                className="rounded-xl border-2 border-[#111111] bg-[#111111] px-4 py-2 text-xs font-bold text-white"
              >
                Voir le CV complet
              </Link>
            </div>
          </RevealBlock>
