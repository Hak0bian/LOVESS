import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const ContactUs = () => {
    const initialValues = {
        name: "",
        email: "",
        company: "",
        message: "",
    };

    const validationSchema = Yup.object({
        name: Yup.string()
            .min(3, "Անունը պետք է լինի առնվազն 3 նիշ")
            .required("Անունը պարտադիր է"),
        email: Yup.string()
            .email("Սխալ էլ. փոստի ֆորմատ")
            .required("Էլ. փոստը պարտադիր է"),
        company: Yup.string(),
        message: Yup.string(),
    });

    const handleSubmit = (values: any, { resetForm }: any) => {
        console.log("Form values:", values);
        resetForm();
    };

    return (
        <div className="max-w-xl mx-auto px-4 pt-10 pb-20 bg-[#E4DAFC]">
            <h3 className="text-2xl text-center font-semibold mb-3">Ցանկանո՞ւմ եք կապ հաստատել մեզ հետ</h3>
            <p className="text-gray-600 text-center pb-10">Լրացրեք ներքևում տրված անհրաժեշտ դաշտերը և թողեք կարճ հաղորդագրություն։ Մենք կփորձենք հնարավորինս շուտ կապնվել Ձեզ հետ։</p>

            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ isSubmitting }) => (
                    <Form className="space-y-4">
                        <div>
                            <label className="block mb-1 text-sm">Անուն *</label>
                            <Field
                                name="name"
                                type="text"
                                className="border border-gray-400 rounded-lg px-3 w-full h-13 outline-0"
                            />
                            <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1"/>
                        </div>

                        <div>
                            <label className="block mb-1 text-sm">Էլ. փոստ *</label>
                            <Field
                                name="email"
                                type="email"
                                className="border border-gray-400 rounded-lg px-3 w-full h-13 outline-0"
                            />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1"/>
                        </div>

                        <div>
                            <label className="block mb-1 text-sm">Ընկերության անուն</label>
                            <Field
                                name="company"
                                type="text"
                                className="border border-gray-400 rounded-lg px-3 w-full h-13 outline-0"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-sm">Հաղորդագրություն</label>
                            <Field
                                as="textarea"
                                name="message"
                                rows="4"
                                className="border border-gray-400 rounded-lg px-3 w-full h-40 outline-0 resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-10 rounded-lg bg-[#6D3EC4] text-white hover:bg-[#502E8F] transition duration-300 cursor-pointer"
                        >
                           Ուղարկել
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default ContactUs;