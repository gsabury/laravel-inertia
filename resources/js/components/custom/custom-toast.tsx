import { Toaster } from "@/components/ui/sonner";

import { toast } from "sonner";

const CustomToast = () => {
    return <Toaster position="bottom-right" duration={4000} richColors />;
};

export { toast, CustomToast };
