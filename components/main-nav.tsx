
import Link from "next/link"
import Image from "next/image"
export function MainNav() {
  return (
    <>
        <div className="">
          <Link href="/">
              <Image src={"/assets/Logo.png"} alt="logo-icon" height={48} width={48}  /> 
          </Link>
        </div>
            
    </>
  )
}

