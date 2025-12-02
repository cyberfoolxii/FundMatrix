'use client'
import { useRouter } from "next/navigation";

const Navigation = () => {
    const router = useRouter();

    const handleClickHome = () => {
        router.push("/");
    };

    const handleClickProject = () => {
        router.push("/projects");
    };

    const handleClickServices = () => {
        router.push("/services");
    };

    const handleClickAboutUs = () => {
        router.push("/about");
    };

    return (
        <div className="hidden lg:flex flex-row items-center gap-12">
            <div
                className="text-lg font-medium text-gray-700 hover:text-black hover:bg-gray-300 px-6 py-3 rounded-xl transition-all duration-200 cursor-pointer"
                onClick={handleClickHome}
            >
                Home
            </div>
            <div
                className="text-lg font-medium text-gray-700 hover:text-black hover:bg-gray-300 px-6 py-3 rounded-xl transition-all duration-200 cursor-pointer"
                onClick={handleClickProject}
            >
                Projects
            </div>
            <div
                className="text-lg font-medium text-gray-700 hover:text-black hover:bg-gray-300 px-6 py-3 rounded-xl transition-all duration-200 cursor-pointer"
                onClick={handleClickServices}
            >
                Services
            </div>
            <div
                className="text-lg font-medium text-gray-700 hover:text-black hover:bg-gray-300 px-6 py-3 rounded-xl transition-all duration-200 cursor-pointer"
                onClick={handleClickAboutUs}
            >
                About
            </div>
        </div>
    );
};

export default Navigation;