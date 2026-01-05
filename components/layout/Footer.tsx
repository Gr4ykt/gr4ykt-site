export default function Footer() {
  return (
    <footer
      className="mx-4 my-6 rounded-2xl"
    >
      <div className="w-full mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          {/* Branding */}
          <a
            href="#"
            className="flex items-center mb-4 sm:mb-0 gap-3"
            style={{ color: "var(--text-primary)" }}
          >
            {/* Reemplaza por tu logo si quieres */}
            <div
              className="h-9 w-9 rounded-xl flex items-center justify-center"
              style={{
                backgroundColor: "var(--btn-primary-bg)",
                color: "var(--btn-primary-text)",
              }}
            >
              <span className="font-bold">G</span>
            </div>

            <span className="self-center text-2xl font-semibold whitespace-nowrap">
              Gr4ykt
            </span>
          </a>

          {/* Links */}
          <ul
            className="flex flex-wrap items-center mb-6 text-sm font-medium sm:mb-0 gap-x-6 gap-y-2"
            style={{ color: "var(--text-secondary)" }}
          >
            <li>
              <a href="#" className="hover:underline">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Licensing
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <hr className="my-6 sm:mx-auto lg:my-8" style={{ borderColor: "var(--border)" }} />

        <span className="block text-sm sm:text-center" style={{ color: "var(--text-secondary)" }}>
          © {new Date().getFullYear()}{" "}
          <a href="#" className="hover:underline">
            Gr4ykt
          </a>
          . All Rights Reserved.
        </span>
      </div>
    </footer>
  )
}
