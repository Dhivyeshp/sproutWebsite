const teamMembers = [
  {
    name: "ALEX THOMPSON",
    role: "CREATIVE DIRECTOR",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    name: "MARIA GARCIA",
    role: "LEAD UI/UX DESIGNER",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    name: "DAVID KIM",
    role: "SENIOR DEVELOPER",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    name: "SOPHIE CHEN",
    role: "MOTION DESIGNER",
    image: "/placeholder.svg?height=400&width=300",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-light leading-tight tracking-tight text-black">
            OUR
            <br />
            TEAM
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden bg-gray-200 aspect-[3/4] mb-6">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div>
                <h3 className="text-lg font-light tracking-wide text-black mb-2">{member.name}</h3>
                <p className="text-sm font-light tracking-wide text-gray-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
